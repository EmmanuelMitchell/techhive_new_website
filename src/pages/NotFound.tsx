import { Helmet } from "react-helmet-async";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 pt-32 text-center">
      <Helmet>
        <title>Page Not Found | Tech Hive Innovations</title>
      </Helmet>
      <p className="font-heading text-7xl font-bold text-primary-blue">404</p>
      <h1 className="font-heading text-2xl font-bold text-text-dark">Page not found</h1>
      <p className="max-w-md text-text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button to="/" variant="gradient">
        Back to Home
      </Button>
    </div>
  );
}
