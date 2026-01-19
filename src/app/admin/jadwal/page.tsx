"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar, MapPin, Clock, User, Check, X } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Schedule {
  id: string;
  userId: string;
  date: string;
  time: string;
  address: string;
  status: string;
  notes: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
  };
}

export default function JadwalAdminPage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchSchedules = useCallback(async () => {
    try {
      const res = await fetch("/api/schedules");
      const data = await res.json();
      setSchedules(data);
    } catch (error) {
      console.error("Failed to fetch schedules:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  const handleUpdateStatus = async (id: string, status: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/schedules/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        fetchSchedules();
      }
    } catch (error) {
      console.error("Failed to update schedule:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "SCHEDULED":
        return <Badge variant="info">Terjadwal</Badge>;
      case "COMPLETED":
        return <Badge variant="success">Selesai</Badge>;
      case "CANCELLED":
        return <Badge variant="error">Dibatalkan</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  const upcomingSchedules = schedules.filter(
    (s) => new Date(s.date) >= new Date() && s.status === "SCHEDULED"
  );
  const pastSchedules = schedules.filter(
    (s) => new Date(s.date) < new Date() || s.status !== "SCHEDULED"
  );

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Jadwal Penjemputan</h1>
        <p className="text-gray-600">Kelola jadwal penjemputan sampah</p>
      </div>

      {/* Upcoming */}
      <Card className="mb-6">
        <CardHeader
          title={`Jadwal Mendatang (${upcomingSchedules.length})`}
          icon={<Calendar className="w-5 h-5" />}
        />

        {upcomingSchedules.length > 0 ? (
          <div className="space-y-4">
            {upcomingSchedules.map((schedule) => (
              <div
                key={schedule.id}
                className="p-4 bg-blue-50 rounded-xl border border-blue-200"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="font-semibold text-gray-900">
                        {schedule.user.name}
                      </span>
                      {schedule.user.phone && (
                        <span className="text-sm text-gray-500">
                          ({schedule.user.phone})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {formatDate(schedule.date)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {schedule.time}
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mt-0.5" />
                      {schedule.address}
                    </div>
                    {schedule.notes && (
                      <p className="text-sm text-gray-500 italic">
                        &quot;{schedule.notes}&quot;
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {getStatusBadge(schedule.status)}
                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          handleUpdateStatus(schedule.id, "COMPLETED")
                        }
                        isLoading={actionLoading === schedule.id}
                        disabled={actionLoading === schedule.id}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Selesai
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() =>
                          handleUpdateStatus(schedule.id, "CANCELLED")
                        }
                        isLoading={actionLoading === schedule.id}
                        disabled={actionLoading === schedule.id}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Tidak ada jadwal mendatang</p>
          </div>
        )}
      </Card>

      {/* Past Schedules */}
      <Card>
        <CardHeader
          title={`Riwayat Jadwal (${pastSchedules.length})`}
          icon={<Clock className="w-5 h-5" />}
        />

        {pastSchedules.length > 0 ? (
          <div className="space-y-3">
            {pastSchedules.map((schedule) => (
              <div
                key={schedule.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {schedule.user.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDate(schedule.date)} • {schedule.time}
                    </p>
                  </div>
                </div>
                {getStatusBadge(schedule.status)}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Belum ada riwayat jadwal</p>
          </div>
        )}
      </Card>
    </div>
  );
}
