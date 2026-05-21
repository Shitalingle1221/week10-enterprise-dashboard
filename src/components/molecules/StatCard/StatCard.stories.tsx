import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from './index';

const meta = {
  title: 'Molecules/StatCard',
  component: StatCard,
  args: {
    children: null,
  },
} satisfies Meta<typeof StatCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Revenue: Story = {
  render: () => (
    <StatCard>
      <StatCard.Body>
        <div>
          <StatCard.Header>Total Revenue</StatCard.Header>
          <StatCard.Value>$284.6K</StatCard.Value>
          <StatCard.Trend>+18.2% vs last month</StatCard.Trend>
        </div>
      </StatCard.Body>
    </StatCard>
  ),
};
