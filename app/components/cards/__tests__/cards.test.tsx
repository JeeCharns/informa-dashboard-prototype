import { fireEvent, render, screen } from "@testing-library/react";
import {
  Card,
  CardHeader,
  CardBody,
  CardContent,
  CardButton,
  MetadataItem,
  ChipIndicator,
  HeroCard,
  EventChecklistCard,
  CampaignPerformanceCard,
  AudienceBreakdownCard,
  PerformanceSummaryCard,
  ScheduleCard,
  ActionCard,
} from "../index";

// Mock next/image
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

describe("Card", () => {
  it("renders children content", () => {
    render(
      <Card>
        <span>Card content</span>
      </Card>,
    );
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("applies default variant styles", () => {
    const { container } = render(
      <Card>
        <span>Content</span>
      </Card>,
    );
    expect(container.firstChild).toHaveClass("bg-white");
  });

  it("applies secondary variant styles", () => {
    const { container } = render(
      <Card variant="secondary">
        <span>Content</span>
      </Card>,
    );
    expect(container.firstChild).toHaveClass("bg-primary-100");
  });

  it("applies primary variant styles", () => {
    const { container } = render(
      <Card variant="primary">
        <span>Content</span>
      </Card>,
    );
    expect(container.firstChild).toHaveClass("bg-primary-700");
  });

  it("renders background image for hero variant", () => {
    render(
      <Card variant="hero" backgroundImage="https://example.com/image.jpg">
        <span>Content</span>
      </Card>,
    );
    const img = document.querySelector("img");
    expect(img).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("applies custom className", () => {
    const { container } = render(
      <Card className="custom-class">
        <span>Content</span>
      </Card>,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});

describe("CardHeader", () => {
  it("renders title", () => {
    render(<CardHeader title="Meeting reminder" />);
    expect(screen.getByText("Meeting reminder")).toBeInTheDocument();
  });

  it("renders link indicator by default", () => {
    render(<CardHeader title="Test" />);
    expect(screen.getByText("arrow_outward")).toBeInTheDocument();
  });

  it("renders pill indicator with correct status", () => {
    render(<CardHeader title="Test" indicator="pill" indicatorStatus="success" />);
    expect(screen.getByText("Good")).toBeInTheDocument();
  });

  it("renders error pill status", () => {
    render(<CardHeader title="Test" indicator="pill" indicatorStatus="error" />);
    expect(screen.getByText("Below")).toBeInTheDocument();
  });

  it("renders neutral pill status", () => {
    render(<CardHeader title="Test" indicator="pill" indicatorStatus="neutral" />);
    expect(screen.getByText("Average")).toBeInTheDocument();
  });

  it("renders value indicator", () => {
    render(<CardHeader title="Test" indicator="value" indicatorValue="100%" />);
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("applies dark mode styles", () => {
    const { container } = render(<CardHeader title="Test" mode="dark" />);
    expect(container.firstChild).toHaveClass("border-black-opacity-20");
  });
});

describe("CardBody", () => {
  it("renders children", () => {
    render(
      <CardBody>
        <span>Body content</span>
      </CardBody>,
    );
    expect(screen.getByText("Body content")).toBeInTheDocument();
  });

  it("applies end alignment by default", () => {
    const { container } = render(
      <CardBody>
        <span>Content</span>
      </CardBody>,
    );
    expect(container.firstChild).toHaveClass("justify-end");
  });

  it("applies start alignment", () => {
    const { container } = render(
      <CardBody align="start">
        <span>Content</span>
      </CardBody>,
    );
    expect(container.firstChild).toHaveClass("justify-start");
  });
});

describe("CardContent", () => {
  it("renders eyebrow text", () => {
    render(<CardContent eyebrow="Next up" />);
    expect(screen.getByText("Next up")).toBeInTheDocument();
  });

  it("renders title", () => {
    render(<CardContent title="Test Title" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders subtitle", () => {
    render(<CardContent subtitle="Test Subtitle" />);
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });

  it("renders description", () => {
    render(<CardContent description="Test description text" />);
    expect(screen.getByText("Test description text")).toBeInTheDocument();
  });
});

describe("CardButton", () => {
  it("renders label", () => {
    render(<CardButton label="Click me" />);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("renders icon when provided", () => {
    render(<CardButton label="Test" icon="confirmation_number" />);
    expect(screen.getByText("confirmation_number")).toBeInTheDocument();
  });

  it("handles click events", () => {
    const handleClick = jest.fn();
    render(<CardButton label="Click" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies primary variant styles by default", () => {
    render(<CardButton label="Test" />);
    expect(screen.getByRole("button")).toHaveClass("bg-primary-700");
  });

  it("applies secondary variant styles", () => {
    render(<CardButton label="Test" variant="secondary" />);
    expect(screen.getByRole("button")).toHaveClass("bg-primary-100");
  });

  it("applies outline variant styles", () => {
    render(<CardButton label="Test" variant="outline" />);
    expect(screen.getByRole("button")).toHaveClass("border");
  });
});

describe("MetadataItem", () => {
  it("renders icon and text", () => {
    render(<MetadataItem icon="schedule" text="14:30" />);
    expect(screen.getByText("schedule")).toBeInTheDocument();
    expect(screen.getByText("14:30")).toBeInTheDocument();
  });

  it("applies light mode styles by default", () => {
    const { container } = render(<MetadataItem icon="schedule" text="14:30" />);
    const text = container.querySelector("span:last-child");
    expect(text).toHaveClass("text-neutral-500");
  });

  it("applies dark mode styles", () => {
    const { container } = render(<MetadataItem icon="schedule" text="14:30" mode="dark" />);
    const text = container.querySelector("span:last-child");
    expect(text).toHaveClass("text-white-opacity-70");
  });
});

describe("ChipIndicator", () => {
  it("renders with default success status", () => {
    render(<ChipIndicator />);
    expect(screen.getByText("Good")).toBeInTheDocument();
  });

  it("renders error status label", () => {
    render(<ChipIndicator status="error" />);
    expect(screen.getByText("Below")).toBeInTheDocument();
  });

  it("renders neutral status label", () => {
    render(<ChipIndicator status="neutral" />);
    expect(screen.getByText("Average")).toBeInTheDocument();
  });

  it("renders custom label", () => {
    render(<ChipIndicator label="Custom" />);
    expect(screen.getByText("Custom")).toBeInTheDocument();
  });

  it("applies success status styles", () => {
    const { container } = render(<ChipIndicator status="success" />);
    expect(container.firstChild).toHaveClass("bg-success-100");
  });

  it("applies error status styles", () => {
    const { container } = render(<ChipIndicator status="error" />);
    expect(container.firstChild).toHaveClass("bg-error-100");
  });
});

describe("HeroCard", () => {
  it("renders event name and countdown", () => {
    render(
      <HeroCard
        eventName="Test Event"
        daysToGo={50}
        date="Jan 1, 2026"
        location="Test Location"
        backgroundImage="https://example.com/image.jpg"
      />,
    );
    expect(screen.getByText("Test Event")).toBeInTheDocument();
    expect(screen.getByText("50 days to go")).toBeInTheDocument();
  });

  it("renders date and location metadata", () => {
    render(
      <HeroCard
        eventName="Test Event"
        daysToGo={50}
        date="Jan 1, 2026"
        location="Test Location"
        backgroundImage="https://example.com/image.jpg"
      />,
    );
    expect(screen.getByText("Jan 1, 2026")).toBeInTheDocument();
    expect(screen.getByText("Test Location")).toBeInTheDocument();
  });

  it("renders action button with custom label", () => {
    render(
      <HeroCard
        eventName="Test Event"
        daysToGo={50}
        date="Jan 1, 2026"
        location="Test Location"
        backgroundImage="https://example.com/image.jpg"
        buttonLabel="Custom Button"
      />,
    );
    expect(screen.getByText("Custom Button")).toBeInTheDocument();
  });
});

describe("EventChecklistCard", () => {
  const mockItems = [
    { id: "1", icon: "close", title: "Task 1", subtitle: "Subtitle 1", date: "Oct 1" },
    {
      id: "2",
      icon: "check",
      title: "Task 2",
      subtitle: "Subtitle 2",
      date: "Oct 2",
      isCompleted: true,
    },
  ];

  it("renders description and checklist items", () => {
    render(<EventChecklistCard description="Test description" items={mockItems} />);
    expect(screen.getByText("Test description")).toBeInTheDocument();
    expect(screen.getByText("Task 1")).toBeInTheDocument();
    expect(screen.getByText("Task 2")).toBeInTheDocument();
  });

  it("renders item dates", () => {
    render(<EventChecklistCard description="Test description" items={mockItems} />);
    expect(screen.getByText("Oct 1")).toBeInTheDocument();
    expect(screen.getByText("Oct 2")).toBeInTheDocument();
  });
});

describe("CampaignPerformanceCard", () => {
  const mockMetrics = [
    { label: "Metric 1", value: "100", delta: "+10%", deltaType: "positive" as const },
    { label: "Metric 2", value: "200", delta: "-5%", deltaType: "negative" as const },
  ];

  it("renders title and metrics", () => {
    render(<CampaignPerformanceCard title="Test Campaign" metrics={mockMetrics} />);
    expect(screen.getByText("Test Campaign")).toBeInTheDocument();
    expect(screen.getByText("Metric 1")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("renders delta indicators", () => {
    render(<CampaignPerformanceCard metrics={mockMetrics} />);
    expect(screen.getByText("+10%")).toBeInTheDocument();
    expect(screen.getByText("-5%")).toBeInTheDocument();
  });
});

describe("AudienceBreakdownCard", () => {
  const mockTabs = [
    {
      id: "role",
      label: "Role",
      segments: [
        { label: "Segment 1", percentage: 30 },
        { label: "Segment 2", percentage: 70 },
      ],
    },
    {
      id: "industry",
      label: "Industry",
      segments: [{ label: "Tech", percentage: 100 }],
    },
  ];

  it("renders title and tabs", () => {
    render(<AudienceBreakdownCard title="Test Breakdown" tabs={mockTabs} />);
    expect(screen.getByText("Test Breakdown")).toBeInTheDocument();
    expect(screen.getByText("Role")).toBeInTheDocument();
    expect(screen.getByText("Industry")).toBeInTheDocument();
  });

  it("renders segments for active tab", () => {
    render(<AudienceBreakdownCard tabs={mockTabs} />);
    expect(screen.getByText("Segment 1")).toBeInTheDocument();
    expect(screen.getByText("30%")).toBeInTheDocument();
  });

  it("switches tabs on click", () => {
    render(<AudienceBreakdownCard tabs={mockTabs} />);
    fireEvent.click(screen.getByText("Industry"));
    expect(screen.getByText("Tech")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });
});

describe("PerformanceSummaryCard", () => {
  it("renders title and description", () => {
    render(<PerformanceSummaryCard title="Test Performance" description="Test description" />);
    expect(screen.getByText("Test Performance")).toBeInTheDocument();
    expect(screen.getByText("Test description")).toBeInTheDocument();
  });

  it("renders status indicator", () => {
    render(<PerformanceSummaryCard title="Test" description="Description" status="success" />);
    expect(screen.getByText("Good")).toBeInTheDocument();
  });
});

describe("ScheduleCard", () => {
  it("renders title and subtitle", () => {
    render(<ScheduleCard title="Test Schedule" subtitle="Next event" />);
    expect(screen.getByText("Test Schedule")).toBeInTheDocument();
    expect(screen.getByText("Next event")).toBeInTheDocument();
  });

  it("renders meeting details when provided", () => {
    render(
      <ScheduleCard
        meeting={{
          title: "Meeting with John",
          time: "2:00 PM",
          location: "Room 101",
        }}
      />,
    );
    expect(screen.getByText("Meeting with John")).toBeInTheDocument();
    expect(screen.getByText("2:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Room 101")).toBeInTheDocument();
  });
});

describe("ActionCard", () => {
  it("renders title", () => {
    render(<ActionCard title="Test Action" />);
    expect(screen.getByText("Test Action")).toBeInTheDocument();
  });

  it("handles click events", () => {
    const handleClick = jest.fn();
    render(<ActionCard title="Test Action" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("handles keyboard events", () => {
    const handleClick = jest.fn();
    render(<ActionCard title="Test Action" onClick={handleClick} />);
    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
