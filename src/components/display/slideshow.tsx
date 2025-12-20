import type { Article } from '@/types/types'
import {
  Circle,
  CircleOutlined,
  KeyboardArrowLeftRounded,
  KeyboardArrowRightRounded,
} from '@mui/icons-material'
import {
  Box,
  CardMedia,
  IconButton,
  Pagination,
  Paper,
  Stack,
  Toolbar,
  useTheme,
} from '@mui/material'
import 'keen-slider/keen-slider.min.css'
import { useKeenSlider } from 'keen-slider/react'
import { useState, type FC } from 'react'
import { StyledLink } from '../nav/styled-link'

type Props = { items: Article[] }

export const SlideShow: FC<Props> = ({ items }) => {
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

  return (
    <Stack spacing={0.5}>
      {loaded && instanceRef.current && (
        <Toolbar
          disableGutters
          variant="dense"
          sx={{ justifyContent: 'space-between' }}
        >
          <Stack direction={'row'} spacing={0.5} useFlexGap>
            <IconButton
              onClick={(e) => {
                e.stopPropagation()
                instanceRef.current?.prev()
              }}
            >
              <KeyboardArrowLeftRounded />
            </IconButton>
            <IconButton
              onClick={(e) => {
                e.stopPropagation()
                instanceRef.current?.next()
              }}
            >
              <KeyboardArrowRightRounded />
            </IconButton>
          </Stack>
          <Pagination
            hideNextButton
            hidePrevButton
            page={currentSlide + 1}
            count={instanceRef.current.track.details.slides.length}
            onChange={(_, p) => instanceRef.current?.moveToIdx(p - 1)}
            renderItem={({ selected, onClick, size }) => {
              return (
                <IconButton
                  size={size}
                  onClick={onClick}
                  disableRipple
                  sx={{ margin: 0 }}
                >
                  {selected && <Circle fontSize="inherit" />}
                  {!selected && <CircleOutlined fontSize="inherit" />}
                </IconButton>
              )
            }}
          />
        </Toolbar>
      )}
      <Box ref={sliderRef} className="keen-slider">
        {items.map(({ thumbnail, title, to }, i) => (
          <Box key={i} className="keen-slider__slide" padding={4}>
            <Paper
              elevation={0}
              sx={({ palette, spacing }) => ({
                borderWidth: 4,
                boxShadow: `${spacing(2)} ${spacing(2)} ${palette.grey['A700']}`,
                backgroundColor: palette.primary.dark,
                color: palette.primary.contrastText,
                overflow: 'hidden',
                borderRadius: 4,
              })}
            >
              <CardMedia
                component={'img'}
                src={thumbnail}
                sx={{ aspectRatio: '21/10' }}
              />
              <StyledLink
                to={to}
                sx={{
                  padding: 2,
                  width: '100%',
                  display: 'block',
                  color: 'inherit',
                }}
                component={'span'}
                title={title}
              >
                {title}
              </StyledLink>
            </Paper>
          </Box>
        ))}
      </Box>
    </Stack>
  )
}
