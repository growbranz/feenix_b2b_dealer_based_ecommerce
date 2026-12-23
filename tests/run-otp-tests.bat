@echo off
set FAST2SMS_TEST_MODE=true
set DEBUG_OTP=false
set NODE_ENV=development
npx tsx tests/otp.test.ts
