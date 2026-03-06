import type { AppProps, AppContext } from "next/app";
import { trpc } from "@/shared/api";
import { SessionProvider, getSession } from "next-auth/react";

import "@/app/global.css";
import { Header } from "@/widgets/header";

function App({ Component, pageProps }: AppProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 md:px-0">
      <SessionProvider session={pageProps.session}>
        <Header />
        <main>
          <Component {...pageProps} />
        </main>
      </SessionProvider>
    </div>
  );
}

App.getInitialProps = async (ctx: AppContext) => {
  return {
    pageProps: {
      session: await getSession(ctx.ctx),
    },
  };
};

export default trpc.withTRPC(App);
