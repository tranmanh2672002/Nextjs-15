import { DatePicker } from '@/components/custom/date-picker'
import type { SelectCustomOption } from '@/components/custom/select-custom'
import { SelectCustom } from '@/components/custom/select-custom'
import {
  Checkbox,
  Input,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Textarea,
} from '@/components/ui'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Label } from '@radix-ui/react-label'
import { useForm } from 'react-hook-form'

const options = [
  {
    label: 'Option 1',
    value: 'option1',
  },
  {
    label: 'Option 2',
    value: 'option2',
  },
  {
    label: 'Option 3',
    value: 'option3',
  },
  {
    label: 'Option 4',
    value: 'option4',
  },
  {
    label: 'Option 5',
    value: 'option5',
  },
] as SelectCustomOption[]

export const Demo = () => {
  const form = useForm({
    defaultValues: {
      input: '',
      select: '',
      multipleSelect: [],
      date: '',
      dateRange: undefined,
      checkbox: false,
      radio: '',
      textarea: '',
      switch: true,
    },
  })

  return (
    <div className="mx-auto mt-20 w-full max-w-[1000px] px-6">
      <div className="py-10 text-center font-semibold text-3xl">Components</div>
      <Form {...form}>
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
          {/* Input */}
          <FormField
            control={form.control}
            name="input"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Input</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter your input" />
                </FormControl>
                <FormMessage />
                <div>Value: {field.value}</div>
              </FormItem>
            )}
          />
          {/* Select */}
          <FormField
            control={form.control}
            name="select"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Select</FormLabel>
                <FormControl>
                  <SelectCustom
                    options={options}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select an option"
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {field.value}</div>
              </FormItem>
            )}
          />
          {/* Multiple Select */}
          <FormField
            control={form.control}
            name="multipleSelect"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Multiple Select</FormLabel>
                <FormControl>
                  <SelectCustom
                    options={options}
                    value={field.value}
                    onChange={field.onChange}
                    mode="multiple"
                    placeholder="Select multiple options"
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {JSON.stringify(field.value)}</div>
              </FormItem>
            )}
          />
          {/* Date */}
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <DatePicker
                    value={field.value}
                    onChange={field.onChange}
                    formatDate="yyyy-MM-dd"
                    placeholder="Select a date"
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {field.value}</div>
              </FormItem>
            )}
          />
          {/* Date Range */}
          <FormField
            control={form.control}
            name="dateRange"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date Range</FormLabel>
                <FormControl>
                  <DatePicker
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select a date range"
                    mode="range"
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {JSON.stringify(field.value)}</div>
              </FormItem>
            )}
          />
          {/* Textarea */}
          <FormField
            control={form.control}
            name="textarea"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Textarea</FormLabel>
                <FormControl>
                  <Textarea
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Enter your textarea"
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {JSON.stringify(field.value)}</div>
              </FormItem>
            )}
          />
          {/* Checkbox */}
          <FormField
            control={form.control}
            name="checkbox"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Checkbox</FormLabel>
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {JSON.stringify(field.value)}</div>
              </FormItem>
            )}
          />
          {/* Radio */}
          <FormField
            control={form.control}
            name="radio"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Radio</FormLabel>
                <FormControl>
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    {options.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem value={option.value} id={option.value}>
                          {option.label}
                        </RadioGroupItem>
                        <Label htmlFor={option.value}>{option.label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
                <div>Value: {JSON.stringify(field.value)}</div>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="switch"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Switch</FormLabel>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
                <div>Value: {JSON.stringify(field.value)}</div>
              </FormItem>
            )}
          />
        </div>
      </Form>
    </div>
  )
}
