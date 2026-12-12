"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { ApiError } from "./api-error";
import { apiClient } from "./client";

async function readServiceStatus() {
  const { data } = await apiClient.GET("/health/ready");
  if (!data) throw new Error("Missing service readiness response");
  return data.status;
}

function retryServiceStatus(failureCount: number, error: Error): boolean {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
    return false;
  }
  return failureCount < 3;
}

function serviceStatusRetryDelay(attemptIndex: number): number {
  return Math.min(250 * 2 ** attemptIndex, 2_000);
}

export function ServiceStatus() {
  const t = useTranslations("Workspace.serviceStatus");
  const { data, isPending, isError } = useQuery({
    queryKey: ["service-readiness"],
    queryFn: readServiceStatus,
    retry: retryServiceStatus,
    retryDelay: serviceStatusRetryDelay,
    refetchOnReconnect: true,
  });
  const label = isPending
    ? t("loading")
    : isError || data !== "ready"
      ? t("unavailable")
      : t("ready");

  return (
    <span role="status" className="text-xs text-sidebar-foreground/75">
      {label}
    </span>
  );
}
