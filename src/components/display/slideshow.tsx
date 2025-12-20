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
  Tooltip,
  Typography,
} from '@mui/material'
import 'keen-slider/keen-slider.min.css'
import { StyledLink } from '../nav/styled-link'
import type { FC } from 'react'
import type { ContentData } from '@/types/types'
import { useHighlightSlideshow } from '@/hooks/useHighlightSlideshow'

const BRAND_COLORS = ['#4285F4', '#EA4335', '#F9AB00', '#34A853'] as const

type Props = { items: Array<ContentData> }

export const SlideShow: FC<Props> = ({ items }) => {
  const { currentSlide, instanceRef, loaded, sliderRef } =
    useHighlightSlideshow()

  return (
    <Stack spacing={0.5}>
      {loaded && instanceRef.current && (
        <Toolbar
          disableGutters
          variant="dense"
          sx={{ justifyContent: 'space-between' }}
        >
          <Stack direction={'row'} spacing={0.5} useFlexGap>
            <Tooltip title={<Typography>Previous</Typography>}>
              <IconButton
                onClick={(e) => {
                  e.stopPropagation()
                  instanceRef.current?.prev()
                }}
              >
                <KeyboardArrowLeftRounded />
              </IconButton>
            </Tooltip>
            <Tooltip title={<Typography>Next</Typography>}>
              <IconButton
                onClick={(e) => {
                  e.stopPropagation()
                  instanceRef.current?.next()
                }}
              >
                <KeyboardArrowRightRounded />
              </IconButton>
            </Tooltip>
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
        {items.map(({ thumbnail, title, path }, i) => (
          <Box key={i} className="keen-slider__slide" padding={4}>
            <Paper
              elevation={0}
              sx={({ palette, spacing }) => ({
                borderWidth: 4,
                boxShadow: `${spacing(2)} ${spacing(2)} ${palette.grey['800']}`,
                backgroundColor: BRAND_COLORS[i],
                color: palette.getContrastText(BRAND_COLORS[i]),
                textDecorationColor: palette.getContrastText(BRAND_COLORS[i]),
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
                to={path.map((p) => encodeURIComponent(p)).join('/') + '.html'}
                variant="h5"
                component={'span'}
                title={title}
                sx={{
                  padding: 4,
                  width: 'fit-content',
                  display: 'block',
                  color: 'inherit',
                  textDecorationColor: 'inherit',
                }}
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
