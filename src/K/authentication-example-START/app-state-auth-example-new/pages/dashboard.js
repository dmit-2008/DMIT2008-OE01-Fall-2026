import { useState, useEffect } from 'react'

import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography'

import Navbar from '@/components/Navbar'

import SimpleDetailsCard from '@/components/SimpleDetailsCard'

import { useAuth } from '@/components/state/AuthProvider'

import { getProtectedPosts } from '@/utils/api/posts'

export default function Dashboard() {
  const [posts, setPosts] = useState([])
  const { user, token } = useAuth({protectedPage: true})

  useEffect(() => {
    getProtectedPosts(token).then((postData) =>{
      console.log("postData", postData)
      setPosts(postData)
    })
  }, [])

  return (
    <>
      <Navbar />
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Typography component="h1" variant="h5">
            Welcome {user && user.firstname}!
          </Typography>
          <Typography component="h2" variant="h5">
            This is your dashboard
          </Typography>
          <Box sx={{ mt: 2 }}>
            {posts.map((post) => (
              <SimpleDetailsCard 
                key={post.id} 
                title={post.title} 
                body={post.body} />
            ))}
          </Box>
        </Box>
      </Container>
    </>
  )
}
