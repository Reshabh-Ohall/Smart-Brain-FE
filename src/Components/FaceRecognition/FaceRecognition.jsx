import './FaceRecognition.css'

export default function FaceRecognition({ imageURL, box }) {
	if (!imageURL) return null
	return (
		<div className='center'>
			<div className='image-container mt2'>
				<img id='inputimage' alt='' src={imageURL} width='500px' height='auto' />
				<div
					className='bounding-box'
					style={{
						top: box.topRow,
						right: box.rightCol,
						bottom: box.bottomRow,
						left: box.leftCol,
					}}
				/>
			</div>
		</div>
	)
}
