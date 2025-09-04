import React from 'react'
import { Grid,Card,CardContent,Typography,CardActions,Button } from '@mui/material'

const Post = () => {
  return (
    <div>
    <>
    {/* <Grid container spacing={-12}> */}
        <Grid size={4}>
        <div style={{display:'flex'}}>
        <Card sx={{
        backgroundImage:'url(https://images.wallpaperscraft.com/image/single/lake_dark_night_152415_2560x1600.jpg)',
        color:'white',
        backgroundPosition:'center',
        backgroundSize:'cover'
    }}>
        <CardContent>
            <Typography style={{textAlign:'center'}}> <h4><b>From the sky or outside of the Earth.</b></h4></Typography>
            <Typography>The moon, a celestial jewel in the night sky, captivates with its ethereal beauty. Its silvery glow, a reflection of the sun's light, illuminates the darkness, transforming the world below into a dreamscape. Marked by craters and pockmarks from eons of cosmic interaction, the moon's surface shimmers, offering a mesmerizing display against the vast expanse of the inky blackness. The moon's gentle light, both soft and penetrating, doesn't merely dispel the darkness; it transforms it, lending an otherworldly glow to the surroundings. </Typography>
        </CardContent>
        <CardActions>
            <Button variant='contained' color='primary'>Read more</Button>
        </CardActions>
    </Card>
    </div>
        </Grid>
        {/* </Grid> */}
    </>
    </div>
)
}

export default Post
