import React from 'react';
import { Root } from '../layouts/Root';
import { MDXComponents } from '../layouts/MDXComponents';

import michiganSvg from './michigan.svg';
import michiganPng from './michigan.png';
import { FocalColorLink } from '../FocalColorLink';

const { p: P } = MDXComponents;

function AboutPage() {
	return (
		<Root
			title="About Me"
			img={michiganSvg.src}
			socialMediaImg={michiganPng.src}
			imgAlt="Illustration of the state of Michigan"
			metaDescription="Some background about me and this website"
			navigation
		>
			<div className="mx-auto max-w-2xl flex-row space-y-6">
				<P>My name is Matt Greer and I am based in Michigan.</P>
				<P>
					I have been a professional software engineer since 2004, but started
					programming as a small child. I <em>really</em> like to build things.
				</P>

				<P>
					My internet footprint has shrunk a lot. But you can still find me on{' '}
					<FocalColorLink
						external
						href="https://bsky.app/profile/retrodotcards.com"
					>
						Bluesky
					</FocalColorLink>{' '}
					or{' '}
					<FocalColorLink href="mailto:matt@mattgreer.dev">
						email me
					</FocalColorLink>
					.
				</P>
			</div>
		</Root>
	);
}

export { AboutPage };
