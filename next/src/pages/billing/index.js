import React from "react";
import {Link, Paper, Typography} from "@mui/material";
import Head from "next/head";
import NextLink from "next/link";
import CreditSection from "@/components/common/settings/auth/signed-in/CreditSection";

function Billing() {
  return (
    <div className="local-scroll-container">
      <Head>
        <title>Billing</title>
      </Head>
      <div className="local-scroll-scrollable flex-center">
        <Paper elevation={4} className="p-6">
          <Typography variant="h5" gutterBottom>
            Billing
          </Typography>

          <div className="flex-between gap-4">
            <CreditSection/>
            <Link component={NextLink} href="/billing/pricing">
              Pricing
            </Link>
          </div>
        </Paper>
      </div>
    </div>
  );
}

export default Billing;
