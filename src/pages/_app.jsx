import { Theme, ThemePanel } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";

export default function MyWebsite({ Component, pageProps }) {
    const getLayout = Component.getLayout || ((page) => page)

    return (
        <Theme
            accentColor="teal"
            grayColor="olive"
        >
           
            {getLayout(<Component {...pageProps} />)}
        </Theme>
    )
}