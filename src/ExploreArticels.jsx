import { useState } from "react";

const articles = [
  {
    id: 1,
    title: "The Power of Ideas That Shape the Future",
    excerpt: "Exploring how innovative thinking and storytelling create real-world impact for individuals and organizations.",
    fullText: `Ideas have the power to transform lives, industries, and societies. By combining creativity with action, we can create meaningful change and inspire others to innovate. Every idea, no matter how small, has the potential to leave a lasting impact.

The most revolutionary changes in human history began with a single idea. From the printing press that democratized knowledge to the internet that connected the world, transformative concepts share common characteristics: they address real problems, challenge existing paradigms, and offer scalable solutions.

In today's rapidly evolving landscape, the ability to generate, refine, and execute ideas has become more crucial than ever. Organizations that foster cultures of innovation consistently outperform their competitors, while individuals who think creatively find themselves better equipped to navigate uncertainty and create opportunities.

The journey from idea to impact requires more than just creativity—it demands strategic thinking, persistence, and the ability to communicate vision effectively. Successful innovators understand that ideas are just the starting point; the real magic happens in the execution phase where concepts transform into tangible solutions.

To harness the power of ideas effectively, we must create environments that encourage experimentation, embrace failure as a learning opportunity, and celebrate diverse perspectives. When we combine bold thinking with disciplined action, we unlock the potential to shape not just our own futures, but the world around us.`,
  },
  {
    id: 2,
    title: "Why Storytelling Inspires Action",
    excerpt: "Stories connect us — discover how narratives fuel meaningful change across industries and communities.",
    fullText: `Storytelling allows people to connect emotionally, share perspectives, and influence decisions. Through compelling narratives, we communicate ideas that resonate, inspire, and drive action in both professional and personal contexts.

Throughout human history, stories have been the primary vehicle for transmitting knowledge, values, and wisdom from one generation to the next. They possess a unique ability to bypass our rational defenses and speak directly to our emotions, making them one of the most powerful tools for creating change.

In the business world, leaders who master the art of storytelling can transform organizational culture, inspire teams to achieve extraordinary results, and build deeper connections with customers. A well-crafted narrative doesn't just convey information—it creates meaning, context, and emotional resonance that facts and figures alone cannot achieve.

The most effective stories follow timeless structures that tap into universal human experiences: the hero's journey, overcoming adversity, transformation through challenge, and the triumph of values over obstacles. These patterns resonate across cultures because they reflect fundamental truths about the human experience.

Modern neuroscience confirms what storytellers have long known: when we hear a story, our brains don't just process the words—we actually experience the events as if we were living them ourselves. This neurological phenomenon explains why stories are so effective at changing minds and inspiring action.

To harness storytelling's power, focus on authenticity, emotional truth, and clear purpose. The most impactful narratives are those that reveal genuine struggles, celebrate real achievements, and offer hope for a better future.`,
  },
  {
    id: 3,
    title: "Top Strategies for Creative Leaders",
    excerpt: "Practical insights to inspire teams, lead with purpose, and foster innovation in a constantly evolving world.",
    fullText: `Creative leaders empower teams, encourage experimentation, and embrace diverse perspectives. By setting clear goals and fostering collaboration, they turn innovative ideas into practical solutions that make an impact.

The landscape of leadership has fundamentally shifted in recent decades. Traditional command-and-control structures have given way to more collaborative, adaptive approaches that recognize creativity as a core competitive advantage. Today's most successful leaders are those who can inspire innovation while maintaining focus and driving results.

Creative leadership begins with cultivating a growth mindset—both in yourself and your team. This means viewing challenges as opportunities, treating failures as learning experiences, and maintaining curiosity even in the face of uncertainty. Leaders who embody these principles create psychological safety that allows team members to take risks and explore new possibilities.

Effective creative leaders also understand the importance of diverse perspectives. They actively seek out different viewpoints, encourage constructive debate, and recognize that the best solutions often emerge from the intersection of seemingly unrelated ideas. This requires humility, open-mindedness, and the ability to synthesize complex information.

Strategic creative leaders balance vision with execution. They can articulate compelling futures while breaking down complex challenges into manageable steps. They understand that innovation requires both blue-sky thinking and disciplined implementation, and they create systems that support both.

Perhaps most importantly, creative leaders lead by example. They demonstrate the behaviors they want to see in their teams: curiosity, resilience, collaboration, and a commitment to continuous learning. By modeling these qualities consistently, they create cultures where creativity can flourish and meaningful impact becomes possible.`,
  },
  {
    id: 4,
    title: "Innovation That Lasts Generations",
    excerpt: "How bold ideas can create long-term transformation and leave a lasting legacy across society.",
    fullText: `Sustainable innovation requires foresight, resilience, and creativity. By planning for the long term and nurturing ideas, we can create solutions that benefit future generations and stand the test of time.

The most impactful innovations in human history share a common characteristic: they continue to benefit society long after their creators are gone. From the scientific method to democratic governance, from public education to renewable energy, generational innovations reshape how we live, work, and relate to one another.

Creating lasting innovation requires a fundamentally different approach than pursuing quick wins or short-term gains. It demands systems thinking—the ability to understand how individual components interact within larger networks and how changes in one area can cascade throughout entire ecosystems.

Generational innovators also possess remarkable patience and persistence. They understand that meaningful change often takes decades to fully manifest and that early setbacks are simply part of the process. They build for the future they want to see, not just the present they inhabit.

Another crucial element is scalability and adaptability. Lasting innovations aren't just brilliant solutions to specific problems—they're flexible frameworks that can evolve and adapt to changing circumstances. They create platforms for further innovation rather than endpoints in themselves.

The environmental and social challenges facing our world today require exactly this kind of generational thinking. Climate change, inequality, and technological disruption are complex, interconnected problems that won't be solved by quick fixes or narrow solutions.

To create innovation that lasts generations, we must think beyond individual success to collective impact, beyond immediate profits to sustainable value, and beyond current limitations to future possibilities. This is how we build a legacy worthy of those who come after us.`,
  },
  {
    id: 5,
    title: "Building a Hub for Collaboration",
    excerpt: "Collaboration and knowledge sharing are key to collective success and driving impactful projects forward.",
    fullText: `Collaboration allows diverse talents to combine forces, generate fresh ideas, and solve complex challenges. Creating a culture of sharing and teamwork accelerates growth and fosters meaningful connections.

In an increasingly interconnected world, the ability to collaborate effectively has become one of the most valuable skills individuals and organizations can develop. The challenges we face—from technological disruption to global health crises—are too complex for any single person or entity to solve alone.

Successful collaboration begins with creating psychological safety—an environment where people feel comfortable sharing ideas, admitting mistakes, and taking creative risks. This requires intentional effort from leaders to model vulnerability, celebrate learning from failure, and ensure that all voices are heard and valued.

The physical and digital spaces we create also play a crucial role in enabling collaboration. Whether designing office layouts that encourage spontaneous interactions or implementing digital tools that facilitate seamless remote teamwork, the environment should support and enhance human connection rather than hinder it.

Effective collaboration also requires clear structures and processes. While creativity and innovation need room to breathe, they also benefit from frameworks that help focus energy, maintain momentum, and ensure accountability. The best collaborative environments balance freedom with structure, creativity with discipline.

One of the most powerful aspects of true collaboration is its ability to generate emergent solutions—outcomes that are greater than the sum of their parts. When diverse perspectives, skills, and experiences come together in the right environment, they can produce innovations that none of the individual contributors could have achieved alone.

Building a hub for collaboration means creating more than just a space or a process—it means fostering a mindset that values collective achievement over individual recognition, that sees diversity as strength, and that understands that our greatest challenges require our combined wisdom to solve.`,
  },
  {
    id: 6,
    title: "Dream Bigger, Think Deeper, Act Bolder",
    excerpt: "Rethinking what it means to live with courage, creativity, and intentional impact every day.",
    fullText: `Big dreams require bold action and deep thinking. By embracing challenges, taking calculated risks, and reflecting thoughtfully, we can achieve meaningful goals and inspire others along the way.

The intersection of dreaming, thinking, and acting represents one of humanity's greatest superpowers. While many people excel in one or two of these areas, those who master all three become agents of transformational change in their communities and beyond.

Dreaming bigger means expanding our vision of what's possible while remaining grounded in reality. It requires the courage to imagine futures that don't yet exist and the wisdom to understand that every great achievement began as someone's "impossible" dream. Big dreamers don't just think about what they want—they envision what the world needs.

Thinking deeper involves developing the intellectual rigor to analyze complex problems, understand systemic relationships, and anticipate unintended consequences. It means moving beyond surface-level solutions to address root causes, considering multiple perspectives, and embracing the discomfort that comes with questioning our own assumptions.

Acting bolder doesn't mean being reckless—it means being willing to take calculated risks in service of meaningful goals. Bold actors understand that the greatest risk is often inaction, that perfectionism can be the enemy of progress, and that failure is simply data for the next iteration.

The magic happens when all three elements work together. Dreams without deep thinking remain fantasies. Thinking without dreams lacks inspiration and direction. Both dreams and thoughts without bold action remain unrealized potential.

Living with intentional impact means recognizing that our choices and actions ripple outward in ways we may never fully understand. When we commit to dreaming bigger, thinking deeper, and acting bolder, we don't just transform our own lives—we create possibilities for others to do the same.`,
  },
];

const ExploreArticles = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const openModal = (article) => setSelectedArticle(article);
  const closeModal = () => setSelectedArticle(null);

  const handleBackToHome = () => {
    // In a real app, you would use React Router's navigate or Next.js router
    window.location.href = '/';
  };

  return (
    <section className="bg-[#F5F5F0] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-16">
          <button
            onClick={handleBackToHome}
            className="flex items-center text-[#E07A5F] font-medium hover:underline transition-colors duration-200"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl font-light text-black text-center flex-1">
            Explore <span className="font-semibold">Articles</span>
          </h1>
          <div className="w-24"></div> {/* Spacer for centering */}
        </div>

        {/* Articles Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-black mb-6 leading-tight">
                  {article.title}
                </h2>
                <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                  {article.excerpt}
                </p>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => openModal(article)}
                  className="text-[#E07A5F] font-medium hover:underline text-lg transition-colors duration-200"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-start p-8 border-b border-gray-200">
              <h2 className="text-4xl font-semibold text-black leading-tight pr-8">
                {selectedArticle.title}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-black text-3xl font-light transition-colors duration-200 flex-shrink-0"
              >
                ×
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-8 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="prose prose-lg max-w-none">
                {selectedArticle.fullText.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed mb-6 text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExploreArticles;