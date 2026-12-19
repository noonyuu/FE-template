import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";

const meta = {
	title: "Components/Button",
	component: Button,
	tags: ["autodocs"],
	argTypes: {
		variant: {
			control: "select",
			options: ["primary", "secondary", "ghost"],
		},
		size: {
			control: "select",
			options: ["sm", "md", "lg"],
		},
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { children: "Button" },
};

export const Secondary: Story = {
	args: { children: "Button", variant: "secondary" },
};

export const Ghost: Story = {
	args: { children: "Button", variant: "ghost" },
};

export const Small: Story = {
	args: { children: "Button", size: "sm" },
};

export const Large: Story = {
	args: { children: "Button", size: "lg" },
};

export const Disabled: Story = {
	args: { children: "Button", disabled: true },
};
