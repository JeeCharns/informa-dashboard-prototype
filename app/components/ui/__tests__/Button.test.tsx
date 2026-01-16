import { fireEvent, render, screen } from "@testing-library/react";
import Button from "../Button";

describe("Button", () => {
  describe("rendering", () => {
    it("renders children text", () => {
      render(<Button>Click me</Button>);
      expect(screen.getByText("Click me")).toBeInTheDocument();
    });

    it("renders as a button element", () => {
      render(<Button>Test</Button>);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("renders left icon when provided", () => {
      render(<Button iconLeft="add">Add item</Button>);
      expect(screen.getByText("add")).toBeInTheDocument();
    });

    it("renders right icon when provided", () => {
      render(<Button iconRight="arrow_forward">Next</Button>);
      expect(screen.getByText("arrow_forward")).toBeInTheDocument();
    });

    it("renders both icons when provided", () => {
      render(
        <Button iconLeft="add" iconRight="arrow_forward">
          Both icons
        </Button>,
      );
      expect(screen.getByText("add")).toBeInTheDocument();
      expect(screen.getByText("arrow_forward")).toBeInTheDocument();
    });
  });

  describe("variants on light background", () => {
    it("applies primary variant styles by default", () => {
      render(<Button>Primary</Button>);
      expect(screen.getByRole("button")).toHaveClass("bg-primary-700");
    });

    it("applies secondary variant styles", () => {
      render(<Button variant="secondary">Secondary</Button>);
      expect(screen.getByRole("button")).toHaveClass("bg-primary-100");
    });

    it("applies tertiary variant styles", () => {
      render(<Button variant="tertiary">Tertiary</Button>);
      expect(screen.getByRole("button")).toHaveClass("border");
      expect(screen.getByRole("button")).toHaveClass("bg-transparent");
    });

    it("applies link variant styles", () => {
      render(<Button variant="link">Link</Button>);
      expect(screen.getByRole("button")).toHaveClass("bg-transparent");
      expect(screen.getByRole("button")).toHaveClass("text-primary-600");
    });
  });

  describe("variants on colour background", () => {
    it("applies primary variant styles on colour", () => {
      render(<Button placement="onColour">Primary</Button>);
      expect(screen.getByRole("button")).toHaveClass("bg-white");
      expect(screen.getByRole("button")).toHaveClass("text-primary-800");
    });

    it("applies secondary variant styles on colour", () => {
      render(
        <Button variant="secondary" placement="onColour">
          Secondary
        </Button>,
      );
      expect(screen.getByRole("button")).toHaveClass("border");
      expect(screen.getByRole("button")).toHaveClass("text-white-opacity-90");
    });

    it("applies link variant styles on colour", () => {
      render(
        <Button variant="link" placement="onColour">
          Link
        </Button>,
      );
      expect(screen.getByRole("button")).toHaveClass("text-white-opacity-90");
    });
  });

  describe("sizes", () => {
    it("applies lg size styles by default", () => {
      render(<Button>Large</Button>);
      expect(screen.getByRole("button")).toHaveClass("h-10");
      expect(screen.getByRole("button")).toHaveClass("px-4");
    });

    it("applies md size styles", () => {
      render(<Button size="md">Medium</Button>);
      expect(screen.getByRole("button")).toHaveClass("h-8");
      expect(screen.getByRole("button")).toHaveClass("px-3");
    });
  });

  describe("interactions", () => {
    it("handles click events", () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      fireEvent.click(screen.getByRole("button"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not fire click when disabled", () => {
      const handleClick = jest.fn();
      render(
        <Button onClick={handleClick} disabled>
          Disabled
        </Button>,
      );
      fireEvent.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("applies disabled attribute when disabled", () => {
      render(<Button disabled>Disabled</Button>);
      expect(screen.getByRole("button")).toBeDisabled();
    });
  });

  describe("custom props", () => {
    it("applies custom className", () => {
      render(<Button className="custom-class">Custom</Button>);
      expect(screen.getByRole("button")).toHaveClass("custom-class");
    });

    it("passes through additional button props", () => {
      render(
        <Button type="submit" name="submit-btn">
          Submit
        </Button>,
      );
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("type", "submit");
      expect(button).toHaveAttribute("name", "submit-btn");
    });

    it("forwards ref to button element", () => {
      const ref = { current: null } as React.RefObject<HTMLButtonElement>;
      render(<Button ref={ref}>Ref test</Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });
  });
});
