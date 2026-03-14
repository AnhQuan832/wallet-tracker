"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Clock } from "lucide-react"

interface TimePickerProps {
  time: Date
  onTimeChange: (time: Date) => void
  disabled?: boolean
}

export function TimePicker({ time, onTimeChange, disabled }: TimePickerProps) {
  const [hours, setHours] = useState(time.getHours().toString().padStart(2, "0"))
  const [minutes, setMinutes] = useState(time.getMinutes().toString().padStart(2, "0"))

  const updateTime = (newHours: string, newMinutes: string) => {
    const newTime = new Date(time)
    newTime.setHours(Number.parseInt(newHours) || 0)
    newTime.setMinutes(Number.parseInt(newMinutes) || 0)
    onTimeChange(newTime)
  }

  const handleHoursChange = (value: string) => {
    const numValue = Number.parseInt(value)
    if (value === "" || (numValue >= 0 && numValue <= 23)) {
      setHours(value)
      updateTime(value, minutes)
    }
  }

  const handleMinutesChange = (value: string) => {
    const numValue = Number.parseInt(value)
    if (value === "" || (numValue >= 0 && numValue <= 59)) {
      setMinutes(value)
      updateTime(hours, value)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start text-left font-normal bg-transparent"
          disabled={disabled}
        >
          <Clock className="mr-2 h-4 w-4" />
          {formatTime(time)}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4">
        <div className="space-y-4">
          <div className="text-sm font-medium">Select Time</div>
          <div className="flex items-center space-x-2">
            <div className="space-y-2">
              <Label htmlFor="hours" className="text-xs">
                Hours
              </Label>
              <Input
                id="hours"
                type="number"
                min="0"
                max="23"
                value={hours}
                onChange={(e) => handleHoursChange(e.target.value)}
                className="w-16 text-center"
                placeholder="00"
              />
            </div>
            <div className="text-lg font-bold mt-6">:</div>
            <div className="space-y-2">
              <Label htmlFor="minutes" className="text-xs">
                Minutes
              </Label>
              <Input
                id="minutes"
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => handleMinutesChange(e.target.value)}
                className="w-16 text-center"
                placeholder="00"
              />
            </div>
          </div>
          <div className="text-xs text-gray-500 text-center">24-hour format</div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
