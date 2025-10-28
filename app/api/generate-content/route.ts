import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { topic, niche, tone } = await request.json();

    // Simulate AI content generation
    const tweetExamples = {
      professional: [
        `Exploring ${topic} in the ${niche} industry. The data shows promising trends that could reshape how we approach business strategies. #Innovation #${niche}`,
        `New insights on ${topic}: Industry leaders in ${niche} are adopting transformative approaches. Here's what you need to know.`,
        `${topic} is revolutionizing ${niche}. Our latest analysis reveals key opportunities for growth and innovation.`,
      ],
      casual: [
        `Just discovered something cool about ${topic} in ${niche}! 🚀 This is going to be huge!`,
        `Can we talk about ${topic}? The ${niche} space is getting really interesting lately 👀`,
        `${topic} + ${niche} = mind blown 🤯 Who else is excited about this?`,
      ],
      humorous: [
        `${topic} in ${niche}: Because why make things simple when you can make them interesting? 😄`,
        `Me: *learns about ${topic}*\nAlso me: *immediately wants to revolutionize ${niche}* 🎭`,
        `${topic} just hit different in ${niche}. And by different, I mean spectacularly confusing and amazing at the same time!`,
      ],
      inspirational: [
        `Every challenge in ${topic} is an opportunity to innovate in ${niche}. Dream big, start small, act now. 💫`,
        `The future of ${niche} starts with understanding ${topic}. Together, we can build something extraordinary. 🌟`,
        `${topic} isn't just a trend—it's a movement transforming ${niche}. Be part of the change. ✨`,
      ],
      educational: [
        `📚 Thread on ${topic} in ${niche}:\n\n1/ Let's break down the fundamentals and why they matter for your business.`,
        `Quick guide to ${topic} for ${niche} professionals:\n\n✅ Key concepts\n✅ Best practices\n✅ Common mistakes to avoid`,
        `Understanding ${topic}: A comprehensive look at its impact on ${niche} and actionable insights you can use today.`,
      ],
      provocative: [
        `Hot take: ${topic} is overrated in ${niche}. Here's what actually matters and why everyone's getting it wrong.`,
        `Unpopular opinion: The way we approach ${topic} in ${niche} is fundamentally broken. Time for a reality check.`,
        `Challenge accepted: ${topic} will transform ${niche} in ways nobody expects. Prove me wrong.`,
      ],
    };

    const tweets = tweetExamples[tone as keyof typeof tweetExamples] || tweetExamples.professional;
    const selectedTweet = tweets[Math.floor(Math.random() * tweets.length)];

    return NextResponse.json({
      success: true,
      content: selectedTweet,
      metadata: {
        topic,
        niche,
        tone,
        characterCount: selectedTweet.length,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to generate content" },
      { status: 500 }
    );
  }
}
