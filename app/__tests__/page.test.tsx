import { render, screen } from "@testing-library/react";
import Home from "../page";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; unoptimized?: boolean },
  ) => {
    const { fill, unoptimized, ...rest } = props;

    return (
      <img
        data-fill={fill ? "true" : undefined}
        data-unoptimized={unoptimized ? "true" : undefined}
        {...rest}
        alt={rest.alt || ""}
      />
    );
  },
}));

describe("Home page", () => {
  it("renders the dashboard layout with hero card", () => {
    render(<Home />);

    expect(screen.getByText("WHX Dubai")).toBeInTheDocument();
    expect(screen.getByText("112 days to go")).toBeInTheDocument();
  });

  it("renders the utility bar", () => {
    render(<Home />);

    expect(screen.getByText(/Welcome Olivia/)).toBeInTheDocument();
  });

  it("renders the Ask Elysia button", () => {
    render(<Home />);

    expect(screen.getByText("Ask Elysia")).toBeInTheDocument();
  });
});
