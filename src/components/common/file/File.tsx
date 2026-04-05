import type { IFile } from '@/shared/interfaces/components/common/file/file.interface'
import type { FC } from 'react'
import Image from '../image/Image'

const File: FC<IFile> = ({ file, attributes }) => {
	return file?.sources ? (
		<video {...attributes} crossOrigin="anonymous">
			{file.sources.map((source, index) => (
				<source
					key={index}
					src={source.url}
					width={source.width}
					height={source.height}
					type={source.mimeType}
				/>
			))}
			Your browser does not support the video tag.
		</video>
	) : (
		file?.image && <Image src={file.image.url} {...(attributes as any)} />
	)
}

export default File
