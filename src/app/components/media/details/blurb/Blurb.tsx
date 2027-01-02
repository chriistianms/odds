'use client'

import { IconEyeMinus, IconEyePlus } from '@tabler/icons-react'
import { MediaDetails } from '@/types'
import { useState } from 'react'
import { vibrate } from '@/utils/barrel/client'

export default function Blurb({ details }: { details: MediaDetails }) {
	const [canExpand, setCanExpand] = useState(false)
	const [isOverviewExpanded, setIsOverviewExpanded] = useState(false)

	return (
		<div className = 'flex flex-col gap-2 items-start w-full'>
			{details.tagline && <h4 className = 'font-satoshi-bold text-pewter-ring uppercase'>{details.tagline}</h4>}

			<div
				className = 'font-medium font-newsreader text-santo tracking-wide w-full wrap-break-word'
				onClick = {canExpand ? () => {
					setIsOverviewExpanded(prev => !prev)
					vibrate()
				} : undefined}
			>
				{!isOverviewExpanded ? (
          <div
            className = 'line-clamp-5'
						ref = {(el) => {
							if (el) setCanExpand(el.scrollHeight > el.clientHeight)
						}}
					>
						{canExpand && (
							<>
								<span
									aria-hidden = 'true'
									className = 'float-right h-[4lh] w-0'
								/>
								<span className = 'clear-both float-right h-[1lh] inline-flex items-center pl-1.5 text-kiss-of-the-scorpion'>
									<IconEyePlus size = {20} />
								</span>
							</>
						)}
						{details.overview}
					</div>
				) : (
					<p>
						{details.overview}
						<span className = 'align-top inline-flex items-center ml-1.5 text-kiss-of-the-scorpion'>
							<IconEyeMinus size = {20} />
						</span>
					</p>
				)}
			</div>
		</div>
	)
}
