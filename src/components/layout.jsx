import Head from 'next/head';

export default function Layout({ children }) {
    return (
        <>
            <Head>
                <title>Sabra Kozlina</title>
            </Head>
            <main className="container">{children}</main>
        </>
    )
}