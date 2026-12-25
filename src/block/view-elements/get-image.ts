import clsx from 'clsx';
import type { ImageAttrs } from '../shared-types';
import { getMaybeLink } from '.';
import { escapeAttribute } from '@wordpress/escape-html';
import getSafeUrlAttribute from './get-safe-url-attribute';

type Props = ImageAttrs;

export default function getImage( {
	linkUrl,
	imageUrl,
	serviceIcon,
	imageWidth,
	imageHeight,
	imageAlt,
	className,
}: Props ): string {
	return getMaybeLink( {
		linkUrl,
		class: clsx(
			'gravatar-block__child',
			'gravatar-block-image',
			serviceIcon && 'gravatar-block-image--account',
			className
		),
		// Only set the extra props for account icons. The image is hidden under a custom text
		// color, so the wrapper carries both the CSS var used as its mask and the accessible
		// name. JSON.stringify() quotes the URL for CSS, and getMaybeLink() escapes both values.
		...( serviceIcon && {
			style: `--gravatar-icon-url: url(${ JSON.stringify( serviceIcon ) })`,
			'aria-label': imageAlt,
		} ),
		children: `<img class="gravatar-block-image__image" src="${ getSafeUrlAttribute(
			imageUrl,
			'image'
		) }" width="${ escapeAttribute( String( imageWidth ) ) }" height="${ escapeAttribute(
			String( imageHeight )
		) }" alt="${ escapeAttribute( imageAlt ) }"/>`,
	} );
}
