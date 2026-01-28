
export enum HoverItems {
    NONE,
    CREATIVE,
    FORMAL,
    DYNAMIC,
    TWO_D,
    THREE_D,
    
}

export const HoverItemsLabels: Record<HoverItems, string> = {
    [HoverItems.NONE]: "None",
    [HoverItems.CREATIVE]: "Creative",
    [HoverItems.FORMAL]: "Formal",
    [HoverItems.DYNAMIC]: "Dynamic",
    [HoverItems.TWO_D]: "2D",
    [HoverItems.THREE_D]: "3D",
};