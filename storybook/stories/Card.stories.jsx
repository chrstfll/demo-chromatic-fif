import { Card } from '../../src/components/Card';

const meta = {
  title: 'Presentation/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Card Title',
    description: 'This is a description inside the card component.',
    variant: 'default'
  }
};

export default meta;

export const Default = {};

export const Outlined = {
  args: {
    title: 'Outlined Card',
    description: 'This variant usually has a border without a solid background.',
    variant: 'outlined'
  }
};

export const Accent = {
  args: {
    title: 'Accent Card',
    description: 'This variant highlights the card with your system accent color.',
    variant: 'accent'
  }
};