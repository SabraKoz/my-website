import { Box, Container } from '@radix-ui/themes'
import Layout from '../components/layout'

export default function Index() {
    return (
        <Container>
            <Box>Welcome to my website!</Box>
        </Container>
    )
}

Index.getLayout = function getLayout(page) {
    return (
        <Layout>
            {page}
        </Layout>
    )
}