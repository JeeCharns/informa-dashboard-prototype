import { render, screen, fireEvent } from "@testing-library/react";
import DashboardLayout from "../DashboardLayout";

// Mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean }) => {
    const { fill, ...rest } = props;
    // eslint-disable-next-line @next/next/no-img-element
    return <img data-fill={fill ? "true" : undefined} {...rest} alt={rest.alt || ""} />;
  },
}));

describe("DashboardLayout", () => {
  it("renders children content", () => {
    render(
      <DashboardLayout>
        <div data-testid="child-content">Test Content</div>
      </DashboardLayout>,
    );

    expect(screen.getByTestId("child-content")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("renders UtilityBar", () => {
    render(
      <DashboardLayout>
        <div>Content</div>
      </DashboardLayout>,
    );

    // UtilityBar contains "Welcome" text by default
    expect(screen.getByText(/Welcome/)).toBeInTheDocument();
  });

  it("renders SideMenu with collapsed nav by default", () => {
    render(
      <DashboardLayout>
        <div>Content</div>
      </DashboardLayout>,
    );

    // SideMenu renders menu items - check for Home icon which is always present
    const homeIcon = screen.getByText("home");
    expect(homeIcon).toBeInTheDocument();
  });

  it("shows Ask Elysia button by default", () => {
    render(
      <DashboardLayout>
        <div>Content</div>
      </DashboardLayout>,
    );

    expect(screen.getByText("Ask Elysia")).toBeInTheDocument();
  });

  it("hides Ask Elysia button when showAskElysia is false", () => {
    render(
      <DashboardLayout showAskElysia={false}>
        <div>Content</div>
      </DashboardLayout>,
    );

    expect(screen.queryByText("Ask Elysia")).not.toBeInTheDocument();
  });

  it("calls onAskElysiaClick when Ask Elysia button is clicked", () => {
    const handleClick = jest.fn();
    render(
      <DashboardLayout onAskElysiaClick={handleClick}>
        <div>Content</div>
      </DashboardLayout>,
    );

    fireEvent.click(screen.getByText("Ask Elysia"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("passes utilityBarProps to UtilityBar", () => {
    render(
      <DashboardLayout utilityBarProps={{ userName: "TestUser" }}>
        <div>Content</div>
      </DashboardLayout>,
    );

    expect(screen.getByText("Welcome TestUser")).toBeInTheDocument();
  });

  it("renders with expanded nav when navExpanded is true", () => {
    render(
      <DashboardLayout navExpanded={true}>
        <div>Content</div>
      </DashboardLayout>,
    );

    // When expanded, labels should be visible
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Attend")).toBeInTheDocument();
  });

  it("applies correct layout structure", () => {
    const { container } = render(
      <DashboardLayout>
        <div>Content</div>
      </DashboardLayout>,
    );

    // Check for main layout structure
    const layoutContainer = container.firstChild as HTMLElement;
    expect(layoutContainer).toHaveClass("flex", "flex-col", "h-screen");

    // Check for header
    const header = container.querySelector("header");
    expect(header).toBeInTheDocument();

    // Check for aside (side menu)
    const aside = container.querySelector("aside");
    expect(aside).toBeInTheDocument();

    // Check for main content area
    const main = container.querySelector("main");
    expect(main).toBeInTheDocument();
    expect(main).toHaveClass("bg-white", "rounded-tl-xl");
  });
});
