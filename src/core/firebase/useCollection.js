import { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';

export const useCollection = (path, { orderByField, direction = 'desc', refreshKey = 0 } = {}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const baseRef = collection(db, path);
        const q = orderByField ? query(baseRef, orderBy(orderByField, direction)) : baseRef;
        const snapshot = await getDocs(q);
        const parsed = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        if (isMounted) setData(parsed);
      } catch (err) {
        if (isMounted) setError(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [path, orderByField, direction, refreshKey]);

  return { data, loading, error };
};
