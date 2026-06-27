export default {
  async fetch(request) {
    const url = new URL(request.url);
    const videoId = url.searchParams.get('videoId');
    const apiKey = 'AIzaSyDeuIpOJUr_QbndLWhXgpjfeH6NxjbMwtc';

    if (!videoId) {
      return new Response('Укажите videoId', { status: 400 });
    }

    const apiUrl = `https://www.googleapis.com/youtube/v3/videos?id=${videoId}&key=${apiKey}&part=snippet,statistics,contentDetails`;

    const response = await fetch(apiUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
        'Accept': 'application/json',
      }
    });

    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      return new Response('Видео не найдено', { status: 404 });
    }

    const video = data.items[0];
    const stats = video.statistics;
    const snippet = video.snippet;

    const result = {
      title: snippet.title,
      channel: snippet.channelTitle,
      views: stats.viewCount || 0,
      likes: stats.likeCount || 0,
      comments: stats.commentCount || 0,
      publishedAt: snippet.publishedAt,
      videoId: videoId,
      url: `https://youtube.com/watch?v=${videoId}`
    };

    return new Response(JSON.stringify(result, null, 2), {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      }
    });
  }
};