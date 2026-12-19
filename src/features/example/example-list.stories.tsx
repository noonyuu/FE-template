import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExampleList } from "./example-list";

const meta = {
	title: "Features/ExampleList",
	component: ExampleList,
} satisfies Meta<typeof ExampleList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
