import { useTheme } from '@mui/material'
import { useKeenSlider } from 'keen-slider/react'
import { useState } from 'react'

export const useHighlightSlideshow = () => {
  const theme = useTheme()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: { spacing: parseInt(theme.spacing(2).slice(0, -2)) },
    initial: 0,
    slideChanged: (slider) => {
      setCurrentSlide(slider.track.details.rel)
    },
    created: () => {
      setLoaded(true)
    },
  })
  return { currentSlide, loaded, sliderRef, instanceRef }
}
