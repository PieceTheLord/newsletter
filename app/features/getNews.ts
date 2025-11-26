export interface NewsItem {
  text: string;
}

export async function getNews(): Promise<NewsItem[]> {
  try {
    const response = await fetch("http://localhost:3000/api/v1/getnews", {
      cache: "no-store", // or 'no-store' for dynamic data
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: NewsItem[] = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch news:", error);
    return []; // Or throw the error, or return a default value
  }
}
