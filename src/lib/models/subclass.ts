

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
    super({ ...data, category: 'Basic' });
    this.type = 'link';
    this.displayName = 'LinkBlock';
    this.url = data.extraData?.url || '#';
    this.icon = data.extraData?.icon || '';
    this.content = data.content || 'My Link';
    this.extraData.url = this.url;
    this.extraData.icon = this.icon;
    this.style = {
        ...this.style,
        width: '100%',
        padding: '8px',
        textAlign: 'center',
        textDecoration: 'underline',
        color: 'black'
    };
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
    super({ ...data, category: 'Basic' });
    this.type = 'image';
    this.displayName = 'ImageBlock';
    this.imageUrl = data.extraData?.imageUrl || '';
    this.altText = data.extraData?.altText || 'Image';
    this.width = data.extraData?.width || '300px';
    this.extraData.imageUrl = this.imageUrl;
    this.extraData.altText = this.altText;
    this.extraData.width = this.width;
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
    super({ ...data, category: 'Basic' });
    this.type = 'text';
    this.displayName = 'TextBlock';
    this.font = data.extraData?.font || 'Arial';
    this.fontSize = data.extraData?.fontSize || '16px';
    this.color = data.extraData?.color || '#333';
    this.extraData.font = this.font;
    this.extraData.fontSize = this.fontSize;
    this.extraData.color = this.color;
    this.style = {
        ...this.style,
        fontFamily: this.font,
        fontSize: this.fontSize,
        color: this.color,
        textAlign: 'center'
    };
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
    super({ ...data, category: 'Basic' });
    this.type = 'button';
    this.displayName = 'ButtonBlock';
    this.buttonLabel = data.extraData?.buttonLabel || 'My Button';
    this.actionUrl = data.extraData?.actionUrl || '#';
    this.extraData.buttonLabel = this.buttonLabel;
    this.extraData.actionUrl = this.actionUrl;
    this.style = {
        ...this.style,
        width: '100%',
        padding: '10px',
        background: 'hsl(var(--primary))',
        color: 'hsl(var(--primary-foreground))',
        border: 'none',
        borderRadius: 'var(--radius)',
        textAlign: 'center',
        textDecoration: 'none',
        display: 'inline-block',
        fontSize: '16px',
        cursor: 'pointer'
    };
  }
}
