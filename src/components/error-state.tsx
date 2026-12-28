import { Button, Card } from "@heroui/react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  homeHref?: string;
};

export const ErrorState = ({
  title = "Something went wrong",
  message,
  onRetry,
  homeHref,
}: ErrorStateProps) => {
  return (
    <div className="flex h-full flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-md rounded-[12px] border border-[#222222] bg-[#111111]">
        <Card.Header className="flex flex-col items-center gap-3 pt-6 pb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--danger)]">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <Card.Title className="text-center text-base font-semibold tracking-[-0.02em] text-[#fafafa]">
            {title}
          </Card.Title>
        </Card.Header>

        {message && (
          <Card.Content className="pb-2">
            <p className="text-center text-sm text-[#8f8f8f]">{message}</p>
          </Card.Content>
        )}

        {(onRetry || homeHref) && (
          <Card.Footer className="flex justify-center gap-2 pt-2 pb-6">
            {onRetry && (
              <Button size="sm" variant="outline" onPress={onRetry}>
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Try again
              </Button>
            )}
            {homeHref && (
              <Link href={homeHref}>
                <Button size="sm" variant="tertiary">
                  <Home className="mr-1.5 h-3.5 w-3.5" />
                  Go home
                </Button>
              </Link>
            )}
          </Card.Footer>
        )}
      </Card>
    </div>
  );
};
