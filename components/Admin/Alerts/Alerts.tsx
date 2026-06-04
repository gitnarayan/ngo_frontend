"use client";

import React, { useEffect, useState } from "react";
import apiClient from "@/utils/api";

export default function Alerts() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any | null>(null);

  // ---------------- FETCH ----------------
  const fetchNotifications = async () => {
    try {
      setLoading(true);

      const res = await apiClient.get("/notification");

      const data =
        res.data?.results ||
        res.data?.data ||
        res.data?.notifications ||
        [];

      setNotifications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log(error);
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // ---------------- DELETE ----------------
  const deleteNotification = async (id: string) => {
    try {
      await apiClient.delete(`/notification/${id}`);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
      if (selected?._id === id) setSelected(null);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- MARK AS READ ----------------
  const markAsRead = async (id: string) => {
    try {
      await apiClient.patch(`/notification/${id}`, {
        isRead: true,
      });

      setNotifications((prev) =>
        prev.map((n) =>
          n._id === id
            ? {
                ...n,
                isRead: true,
                readAt: new Date().toISOString(), // UI fallback tracking
              }
            : n
        )
      );

      setSelected((prev: any) =>
        prev && prev._id === id
          ? {
              ...prev,
              isRead: true,
              readAt: new Date().toISOString(),
            }
          : prev
      );
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- DATE FORMAT ----------------
  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-5">Alerts</h1>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : notifications.length === 0 ? (
          <div className="text-center text-gray-500 p-4 border rounded">
            No notifications found
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((item) => (
              <div
                key={item._id}
                className={`p-4 rounded-lg border flex justify-between ${
                  item.isRead ? "bg-gray-100" : "bg-white"
                }`}
              >
                {/* LEFT SIDE */}
                <div className="space-y-1">
                  <h2 className="font-semibold">
                    {item.title}
                  </h2>

                  <p className="text-sm text-gray-600">
                    {item.message}
                  </p>

                  {/* CREATED TIME */}
                  <p className="text-xs text-gray-500">
                    Created: {formatDate(item.createdAt)}
                  </p>

                  {/* DEADLINE (if exists) */}
                  {item.deadline && (
                    <p className="text-xs text-red-500">
                      Deadline: {formatDate(item.deadline)}
                    </p>
                  )}

                  {/* READ TIME */}
                  {item.isRead && (
                    <p className="text-xs text-green-600">
                      Read At:{" "}
                      {formatDate(item.readAt || item.updatedAt)}
                    </p>
                  )}

                  {/* STATUS */}
                  <p className="text-xs">
                    Status:{" "}
                    <span
                      className={
                        item.isRead
                          ? "text-green-600"
                          : "text-red-500"
                      }
                    >
                      {item.isRead ? "Read" : "Unread"}
                    </span>
                  </p>
                </div>

                {/* RIGHT BUTTONS */}
                <div className="flex gap-2 items-start">
                  <button
                    onClick={() => setSelected(item)}
                    className="px-3 py-1 text-sm bg-blue-600 text-white rounded"
                  >
                    Open
                  </button>

                  <button
                    onClick={() => deleteNotification(item._id)}
                    className="px-3 py-1 text-sm bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* POPUP */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[420px] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-2">
              {selected.title}
            </h2>

            <p className="text-gray-700 mb-3">
              {selected.message}
            </p>

            <div className="text-sm space-y-1 mb-4 text-gray-600">
              <p>Created: {formatDate(selected.createdAt)}</p>

              {selected.deadline && (
                <p className="text-red-500">
                  Deadline: {formatDate(selected.deadline)}
                </p>
              )}

              {selected.isRead && (
                <p className="text-green-600">
                  Read At:{" "}
                  {formatDate(
                    selected.readAt || selected.updatedAt
                  )}
                </p>
              )}

              <p>
                Status:{" "}
                <span
                  className={
                    selected.isRead
                      ? "text-green-600"
                      : "text-red-500"
                  }
                >
                  {selected.isRead ? "Read" : "Unread"}
                </span>
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelected(null)}
                className="px-3 py-1 bg-gray-300 rounded"
              >
                Close
              </button>

              {!selected.isRead && (
                <button
                  onClick={() => markAsRead(selected._id)}
                  className="px-3 py-1 bg-green-600 text-white rounded"
                >
                  Mark as Read
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}