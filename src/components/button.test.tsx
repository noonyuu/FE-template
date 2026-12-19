import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { Button } from "./button";

describe("Button", () => {
	it("renders children", () => {
		render(<Button>click me</Button>);
		expect(
			screen.getByRole("button", { name: "click me" }),
		).toBeInTheDocument();
	});

	it("calls onClick when clicked", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(<Button onClick={onClick}>click</Button>);

		await user.click(screen.getByRole("button"));

		expect(onClick).toHaveBeenCalledOnce();
	});

	it("is type=button by default", () => {
		render(<Button>x</Button>);
		expect(screen.getByRole("button")).toHaveAttribute("type", "button");
	});

	it("applies variant and size classes", () => {
		render(
			<Button variant="secondary" size="sm">
				x
			</Button>,
		);
		const button = screen.getByRole("button");
		expect(button).toHaveClass("bg-gray-100");
		expect(button).toHaveClass("h-8");
	});

	it("does not fire onClick when disabled", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(
			<Button onClick={onClick} disabled>
				click
			</Button>,
		);

		await user.click(screen.getByRole("button"));

		expect(onClick).not.toHaveBeenCalled();
	});
});
