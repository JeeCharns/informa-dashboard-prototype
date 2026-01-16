import { render, screen, fireEvent } from "@testing-library/react";
import {
  Icon,
  NavItem,
  MenuItem,
  SubNavItem,
  SubNavFolder,
  SubNav,
  MenuTooltip,
  TabItem,
  ButtonIcon,
  Logo,
} from "../index";

// Mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />;
  },
}));

describe("Icon", () => {
  it("renders the icon name", () => {
    render(<Icon name="home" />);
    expect(screen.getByText("home")).toBeInTheDocument();
  });

  it("applies custom size", () => {
    render(<Icon name="settings" size={24} />);
    const icon = screen.getByText("settings");
    expect(icon).toHaveStyle({ width: "24px", height: "24px" });
  });
});

describe("NavItem", () => {
  it("renders with label and icon", () => {
    render(<NavItem label="Dashboard" icon="dashboard" />);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("dashboard")).toBeInTheDocument();
  });

  it("shows dropdown arrow for default type", () => {
    render(<NavItem label="Menu" type="default" />);
    expect(screen.getByText("keyboard_arrow_down")).toBeInTheDocument();
  });

  it("shows count for number type", () => {
    render(<NavItem label="Items" type="number" count={42} />);
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("shows tag for tag type", () => {
    render(<NavItem label="Feature" type="tag" tagText="Beta" />);
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<NavItem label="Clickable" onClick={handleClick} />);
    fireEvent.click(screen.getByText("Clickable"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies active state styling", () => {
    const { container } = render(<NavItem label="Active" state="active" />);
    const navItem = container.firstChild;
    expect(navItem).toHaveClass("bg-primary-100");
  });
});

describe("MenuItem", () => {
  it("renders with icon", () => {
    render(<MenuItem icon="home" />);
    expect(screen.getByText("home")).toBeInTheDocument();
  });

  it("shows label when showText is true", () => {
    render(<MenuItem icon="settings" label="Settings" showText={true} />);
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<MenuItem icon="home" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("SubNavItem", () => {
  it("renders with label", () => {
    render(<SubNavItem label="Overview" />);
    expect(screen.getByText("Overview")).toBeInTheDocument();
  });

  it("shows icon when showIcon is true", () => {
    render(<SubNavItem label="Home" icon="home" showIcon={true} />);
    expect(screen.getByText("home")).toBeInTheDocument();
  });

  it("shows arrow when showArrowRight is true", () => {
    render(<SubNavItem label="More" showArrowRight={true} />);
    expect(screen.getByText("keyboard_arrow_right")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<SubNavItem label="Click me" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("SubNavFolder", () => {
  it("renders with label", () => {
    render(<SubNavFolder label="Milan 2025" />);
    expect(screen.getByText("Milan 2025")).toBeInTheDocument();
  });

  it("shows down arrow when not expanded", () => {
    render(<SubNavFolder label="Folder" isExpanded={false} />);
    expect(screen.getByText("keyboard_arrow_down")).toBeInTheDocument();
  });

  it("shows up arrow when expanded", () => {
    render(<SubNavFolder label="Folder" isExpanded={true} />);
    expect(screen.getByText("keyboard_arrow_up")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<SubNavFolder label="Folder" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("MenuTooltip", () => {
  it("renders label when visible", () => {
    render(<MenuTooltip label="Navigation" visible={true} />);
    expect(screen.getByText("Navigation")).toBeInTheDocument();
  });

  it("does not render when not visible", () => {
    render(<MenuTooltip label="Hidden" visible={false} />);
    expect(screen.queryByText("Hidden")).not.toBeInTheDocument();
  });
});

describe("TabItem", () => {
  it("renders with label", () => {
    render(<TabItem label="Details" />);
    expect(screen.getByText("Details")).toBeInTheDocument();
  });

  it("applies active state styling", () => {
    const { container } = render(<TabItem label="Active Tab" state="active" />);
    const button = container.querySelector("button");
    expect(button).toHaveClass("border-b-2");
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<TabItem label="Click" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("ButtonIcon", () => {
  it("renders with default icon", () => {
    render(<ButtonIcon />);
    expect(screen.getByText("keyboard_arrow_right")).toBeInTheDocument();
  });

  it("renders with custom icon", () => {
    render(<ButtonIcon icon="arrow_back" />);
    expect(screen.getByText("arrow_back")).toBeInTheDocument();
  });

  it("is disabled when state is disabled", () => {
    render(<ButtonIcon state="disabled" />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("calls onClick when not disabled", () => {
    const handleClick = jest.fn();
    render(<ButtonIcon onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", () => {
    const handleClick = jest.fn();
    render(<ButtonIcon state="disabled" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });
});

describe("Logo", () => {
  it("renders default logo", () => {
    const { container } = render(<Logo brand="default" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders myInforma logo", () => {
    render(<Logo brand="myInforma" />);
    expect(screen.getByAltText("myInforma")).toBeInTheDocument();
  });
});

describe("SubNav", () => {
  const mockGroups = [
    {
      label: "Upcoming Events",
      items: [
        { icon: "today", label: "My Schedule" },
        { icon: "travel", label: "Travel & Accommodation" },
      ],
    },
  ];

  it("renders with title", () => {
    render(<SubNav title="Event planner" />);
    expect(screen.getByText("Event planner")).toBeInTheDocument();
  });

  it("renders overview item when provided", () => {
    render(
      <SubNav title="Event planner" overviewItem={{ icon: "control_camera", label: "Overview" }} />,
    );
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("control_camera")).toBeInTheDocument();
  });

  it("renders group labels", () => {
    render(<SubNav title="Event planner" groups={mockGroups} />);
    expect(screen.getByText("Upcoming Events")).toBeInTheDocument();
  });

  it("renders group items", () => {
    render(<SubNav title="Event planner" groups={mockGroups} />);
    expect(screen.getByText("My Schedule")).toBeInTheDocument();
    expect(screen.getByText("Travel & Accommodation")).toBeInTheDocument();
  });

  it("applies correct width when open", () => {
    const { container } = render(<SubNav title="Test" isOpen={true} />);
    const subNav = container.firstChild;
    expect(subNav).toHaveClass("w-70");
  });

  it("applies collapsed styles when closed", () => {
    const { container } = render(<SubNav title="Test" isOpen={false} />);
    const subNav = container.firstChild;
    expect(subNav).toHaveClass("w-0");
    expect(subNav).toHaveClass("opacity-0");
  });

  it("calls onClick on overview item when clicked", () => {
    const handleClick = jest.fn();
    render(
      <SubNav
        title="Test"
        overviewItem={{ icon: "home", label: "Overview", onClick: handleClick }}
      />,
    );
    fireEvent.click(screen.getByText("Overview"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onClick on group items when clicked", () => {
    const handleClick = jest.fn();
    const groupsWithClick = [
      {
        label: "Test Group",
        items: [{ icon: "today", label: "Clickable Item", onClick: handleClick }],
      },
    ];
    render(<SubNav title="Test" groups={groupsWithClick} />);
    fireEvent.click(screen.getByText("Clickable Item"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders children when provided", () => {
    render(
      <SubNav title="Test">
        <div data-testid="custom-child">Custom Content</div>
      </SubNav>,
    );
    expect(screen.getByTestId("custom-child")).toBeInTheDocument();
  });
});
