
"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"
import * as ResizablePrimitive from "react-resizable-panels"

import { cn } from "@/lib/utils"

type ResizablePanelGroupProps =
    React.ComponentProps<typeof ResizablePrimitive.Group> & {
    direction?: "horizontal" | "vertical"
}

const ResizablePanelGroup = ({
                                 className,
                                 direction,
                                 orientation,
                                 ...props
                             }: ResizablePanelGroupProps) => (
    <ResizablePrimitive.Group
        orientation={orientation ?? direction ?? "horizontal"}
        className={cn(
            "flex h-full w-full aria-[orientation=vertical]:flex-col",
            className
        )}
        {...props}
    />
)

const ResizablePanel = ResizablePrimitive.Panel

const ResizableHandle = ({
                             withHandle,
                             className,
                             ...props
                         }: React.ComponentProps<typeof ResizablePrimitive.Separator> & {
    withHandle?: boolean
}) => (
    <ResizablePrimitive.Separator
        className={cn(
            "relative flex w-px items-center justify-center bg-border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 aria-[orientation=vertical]:h-px aria-[orientation=vertical]:w-full",
            className
        )}
        {...props}
    >
        {withHandle && (
            <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
                <GripVertical className="h-2.5 w-2.5" />
            </div>
        )}
    </ResizablePrimitive.Separator>
)

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
