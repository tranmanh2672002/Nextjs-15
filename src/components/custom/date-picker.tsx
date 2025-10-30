import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import * as React from 'react'
import type { DateRange, Matcher } from 'react-day-picker'

import { cn } from '@/lib/utils'

import { enUS, vi } from 'date-fns/locale'
import { useLocale } from 'next-intl'
import {
  Button,
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../ui'

type Props = {
  value?: string | DateRange
  onChange?: (value?: string | DateRange) => void
  placeholder?: string
  disabled?: Matcher | Matcher[] | undefined
  className?: string
  mode?: 'single' | 'range'
  disabledDate?: (date: Date) => boolean
  maxDate?: Date
  minDate?: Date
  formatDate?: string
}

export const DatePicker = ({
  onChange,
  value,
  placeholder,
  disabled,
  className,
  mode = 'single',
  disabledDate,
  maxDate,
  minDate,
  formatDate = 'yyyy/MM/dd',
}: Props) => {
  const [open, setOpen] = React.useState(false)

  const locale = useLocale()

  const localeValue = React.useMemo(() => {
    switch (locale) {
      case 'en':
        return enUS
      case 'vi':
        return vi
      default:
        return enUS
    }
  }, [locale])

  const formatDateRange = (date: DateRange) => {
    return date
      ? `${
          date.from
            ? format(date.from as Date, formatDate, {
                locale: localeValue,
              })
            : ''
        } - ${
          date.to
            ? format(date.to as Date, formatDate, {
                locale: localeValue,
              })
            : ''
        }`
      : placeholder
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          aria-expanded={open}
          className={cn(
            'w-full justify-between data-[state=open]:border-primary-400',
            className,
          )}
        >
          {mode === 'single' && (
            <span
              className={cn('', {
                'text-muted-foreground': !value,
              })}
            >
              {value
                ? format(value as string, formatDate, { locale: localeValue })
                : placeholder}
            </span>
          )}
          {mode === 'range' && (
            <span
              className={cn('', {
                'text-muted-foreground': !value,
              })}
            >
              {formatDateRange(value as DateRange)}
            </span>
          )}
          <CalendarIcon className="size-4 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      {!disabled && (
        <PopoverContent className="w-auto border-none bg-white p-0">
          {mode === 'range' ? (
            <Calendar
              locale={localeValue}
              disabled={disabledDate}
              captionLayout="dropdown"
              fromYear={1900}
              toYear={new Date().getFullYear() + 10}
              mode="range"
              numberOfMonths={2}
              selected={
                value
                  ? {
                      from: (value as DateRange).from as Date,
                      to: (value as DateRange).to as Date,
                    }
                  : undefined
              }
              onSelect={(e) => {
                onChange?.(e)
              }}
            />
          ) : (
            <Calendar
              locale={localeValue}
              disabled={{ before: minDate, after: maxDate } as Matcher}
              defaultMonth={value ? new Date(value as string) : new Date()}
              captionLayout="dropdown"
              fromYear={1900}
              toYear={new Date().getFullYear() + 10}
              mode="single"
              selected={value ? new Date(value as string) : undefined}
              onSelect={(e) => {
                if (e) {
                  onChange?.(e?.toISOString())
                }
              }}
            />
          )}
        </PopoverContent>
      )}
    </Popover>
  )
}
