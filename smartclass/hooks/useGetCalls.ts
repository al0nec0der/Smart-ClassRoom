'use client'

import { useUser } from "@clerk/nextjs";
import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";

type CallType = 'ended' | 'upcoming' | 'all';

export const useGetCalls = (type: CallType = 'all') => {
    const { user } = useUser();
    const client = useStreamVideoClient();
    const [calls, setCalls] = useState<Call[]>();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const loadCalls = async () => {
            if (!client || !user?.id) return;
            
            setIsLoading(true);
      
            try {
              // Define filter conditions based on the call type
              let filter_conditions: any = {
                starts_at: { $exists: true },  // Calls must have a start time
                $or: [
                  { created_by_user_id: user.id },  // User is the creator
                  { members: { $in: [user.id] } },  // OR user is a member of the call
                ],
              };

              // Add specific time filters based on type
              if (type === 'ended') {
                // Only calls that have already started
                filter_conditions.starts_at = { 
                  ...filter_conditions.starts_at,
                  $lte: new Date().toISOString() 
                };
              } else if (type === 'upcoming') {
                // Only calls that are in the future
                filter_conditions.starts_at = { 
                  ...filter_conditions.starts_at,
                  $gt: new Date().toISOString() 
                };
              }

              const { calls } = await client.queryCalls({
                  sort: [{ field: 'starts_at', direction: -1 }],  // Sort by start time (latest first)
                  filter_conditions,
                });
      
              setCalls(calls);
            } catch (error) {
              console.error(error);
            } finally {
              setIsLoading(false);
            }
          };

        loadCalls()
    }, [client, user?.id, type])

    return { calls, isLoading }
}
