export default async function handler(req, res) {
  try {
    const response = await fetch('https://api.github.com/users/ishvit23/repos?sort=stars&per_page=6', {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch repositories');
    }
    
    const repos = await response.json();
    res.status(200).json(repos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch repositories' });
  }
}
