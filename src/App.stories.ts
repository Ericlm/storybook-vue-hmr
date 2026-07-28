import type { Meta, StoryObj } from '@storybook/vue3-vite'
import App from './App.vue'

const meta = {
  component: App,
} satisfies Meta<typeof App>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
