import { Stack } from "expo-router";
import { BookingProvider } from "../context/BookingContext";
import { ThemeProvider } from "../context/ThemeContext"; 

export default function RootLayout() {
  return (
    <ThemeProvider> 
      <BookingProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="auth/login" />
          <Stack.Screen name="auth/register" />
          <Stack.Screen name="auth/forgot-password" />
          <Stack.Screen name="mode/index" />
          <Stack.Screen name="invite/home" />
          <Stack.Screen name="invite/create-request" />
          <Stack.Screen name="invite/activity" />
          <Stack.Screen name="invite/location" />
          <Stack.Screen name="invite/duration" />
          <Stack.Screen name="invite/summary" />
          <Stack.Screen name="invite/date-time" />
          <Stack.Screen name="invite/companion-detail" />
          <Stack.Screen name="invite/offers" />
          <Stack.Screen name="invite/payment" />
          <Stack.Screen name="invite/chat" />
          <Stack.Screen name="invite/checkin" />
          <Stack.Screen name="invite/date-active" />
          <Stack.Screen name="invite/notifications" />
          <Stack.Screen name="invite/payment-success" />
          <Stack.Screen name="invite/search" />
          <Stack.Screen name="companion/home" />
        </Stack>
      </BookingProvider>
    </ThemeProvider>
  );
}