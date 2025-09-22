
import { Block, type BlockData } from './block';

export interface LinkBlockData extends BlockData {
  extraData?: {
    url?: string;
    icon?: string;
  };
}

export class LinkBlock extends Block {
  url: string;
  icon: string;
  displayName: string;

  constructor(data: Partial<LinkBlockData>) {
    super(data);  // Inherit properties from Block class
    this.type = 'link';  // Explicitly set the type to "link"
    this.category = data.category || 'Social Media'; // Explicitly set the category (default to 'Social Media')
    this.extraData.url = data.extraData?.url || '';  // URL for the link
    this.extraData.icon = data.extraData?.icon || ''; // Icon for the link
    this.displayName = 'LinkBlock';

    // Also assign to top-level for easier access if needed, though extraData is the source of truth
    this.url = this.extraData.url;
    this.icon = this.extraData.icon;
  }
}

export interface ImageBlockData extends BlockData {
  extraData?: {
    imageUrl?: string;
    altText?: string;
    width?: string;
  };
}

export class ImageBlock extends Block {
  imageUrl: string;
  altText: string;
  width: string;
  displayName: string;

  constructor(data: Partial<ImageBlockData>) {
    super(data);  // Inherit properties from Block class
    this.type = 'image';  // Explicitly set the type to "image"
    this.category = data.category || 'Commerce'; // Explicitly set the category (default to 'Commerce')
    this.extraData.imageUrl = data.extraData?.imageUrl || '';  // URL of the image
    this.extraData.altText = data.extraData?.altText || 'Image'; // Alt text
    this.extraData.width = data.extraData?.width || '300px';   // Image width
    this.displayName = 'ImageBlock';

    // Also assign to top-level for easier access if needed
    this.imageUrl = this.extraData.imageUrl;
    this.altText = this.extraData.altText;
    this.width = this.extraData.width;
  }
}

export interface TextBlockData extends BlockData {
  extraData?: {
    font?: string;
    fontSize?: string;
    color?: string;
  };
}

export class TextBlock extends Block {
  font: string;
  fontSize: string;
  color: string;
  displayName: string;

  constructor(data: Partial<TextBlockData>) {
    super(data);  // Inherit properties from Block class
    this.type = 'text';  // Explicitly set the type to "text"
    this.category = data.category || 'General'; // Explicitly set the category (default to 'General')
    this.extraData.font = data.extraData?.font || 'Arial';     // Font style
    this.extraData.fontSize = data.extraData?.fontSize || '16px'; // Font size
    this.extraData.color = data.extraData?.color || '#333';    // Text color
    this.displayName = 'TextBlock';
    
    // Also assign to top-level for easier access if needed
    this.font = this.extraData.font;
    this.fontSize = this.extraData.fontSize;
    this.color = this.extraData.color;
  }
}

export interface ButtonBlockData extends BlockData {
  extraData?: {
    buttonLabel?: string;
    actionUrl?: string;
  };
}

export class ButtonBlock extends Block {
  buttonLabel: string;
  actionUrl: string;
  displayName: string;

  constructor(data: Partial<ButtonBlockData>) {
    super(data); // Inherit properties from Block class
    this.type = 'button';  // Explicitly set the type to "button"
    this.category = data.category || 'General'; // Explicitly set the category (default to 'General')
    this.extraData.buttonLabel = data.extraData?.buttonLabel || 'Click Me'; // Default button text
    this.extraData.actionUrl = data.extraData?.actionUrl || '#'; // Default action (URL or link)
    this.displayName = 'ButtonBlock';

    // Also assign to top-level for easier access if needed
    this.buttonLabel = this.extraData.buttonLabel;
    this.actionUrl = this.extraData.actionUrl;
  }
}
