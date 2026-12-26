import React from "react";
import type { Meta, StoryFn } from "@storybook/react-vite";
import Table from "./Table";

// You can learn about this: https://storybook.js.org/docs/react/writing-stories/introduction

export default {
  title: "Table",
  component: Table,
  parameters: {
    // Addon @storybook/addon-a11y: corre axe-core sobre la tabla renderizada.
    a11y: {
      config: {
        rules: [{ id: "color-contrast", enabled: true }],
      },
    },
  },
} as Meta;

const Template: StoryFn = (args) => <Table {...args} />;

const data = [
  {
    id: "1",
    name: "Item 1",
    description: "Description of Item 1",
    amount: 10.99,
  },
  {
    id: "2",
    name: "Item 2",
    description: "Description of Item 2",
    amount: 5.49,
  },
  {
    id: "3",
    name: "Item 3",
    description: "Description of Item 3",
    amount: 20.0,
  },
  {
    id: "4",
    name: "Item 4",
    description: "Description of Item 4",
    amount: 8.75,
  },
  {
    id: "5",
    name: "Item 5",
    description: "Description of Item 5",
    amount: 15.25,
  },
];

const headers = [
  { attributeName: "name", displayText: "Nombre" },
  { attributeName: "description", displayText: "Descripción" },
  { attributeName: "amount", displayText: "Cantidad" },
];

export const Primary = Template.bind({});
Primary.args = {
  headers: headers,
  rows: data,
};

export const EmptyTableMessage = Template.bind({});
EmptyTableMessage.args = {
  headers: headers,
  rows: [],
};

export const CustomEmptyTableMessage = Template.bind({});
CustomEmptyTableMessage.args = {
  headers: headers,
  rows: [],
  options: {
    noRowsText: "Hey, check your data, there are no rows.",
  },
};

export const NoHeaders = Template.bind({});
NoHeaders.args = {
  headers: [],
  rows: data,
};

export const HeadersAutoFill = Template.bind({});
HeadersAutoFill.args = {
  headers: [],
  rows: data,
  options: {
    HeadersAutoFill: true,
  },
};

// Click a header to cycle unsorted → ascending → descending → unsorted.
// The `amount` column sorts numerically even though the values are strings.
export const Sortable = Template.bind({});
Sortable.args = {
  headers: headers,
  rows: data,
  options: {
    sortable: true,
  },
};
