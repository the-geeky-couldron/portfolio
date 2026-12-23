// Work case studies. Every claim and figure comes from the résumé or earlier
// site copy. Clients are described the way the résumé describes them.
// results: [figure, dots lit out of 100, what it means]
const specialist = "Data science specialist, Brainlabs, April 2025 to August 2026";

export const cases = [
  {
    id: "searchiq",
    title: "SearchIQ",
    line: "SEO analysis in weeks instead of months.",
    figure: "85% less analysis time",
    intro: "SearchIQ is a set of AI tools for search strategists at Brainlabs. I designed and delivered it, from the retrieval layer to the release pipeline.",
    role: specialist,
    tech: "Python, GCP, Pinecone, FAISS, Hugging Face, Ollama, Google Cloud Build",
    scene: "cluster",
    colors: ["#5b9dff", "#7fe3ff", "#ffffff"],
    problemTitle: "Every project started with months of analysis",
    problem: [
      "SEO analysis was taking months per project. The work includes finding which search phrases belong together, judging how hard each one is to rank for and spotting content opportunities.",
      "SearchIQ brings that work together, and adds a chatbot that strategists can ask about keywords and search volume.",
    ],
    steps: [
      ["Group phrases by meaning", "Embeddings turn each search phrase into a position, with similar meanings close together. That lets phrases be clustered into topics even when they share no words."],
      ["Read the live results", "The tools look at real search results to estimate how hard a term is to rank for and which features appear on the page."],
      ["Ground the chatbot in documents", "Content is split into chunks, tagged with metadata and stored in Pinecone and FAISS. Hybrid retrieval finds the right passages before a model writes an answer."],
      ["Measure the answers", "LLM evaluation frameworks track groundedness, context relevancy, hallucination risk and answer quality."],
      ["Bring the cost down", "I optimised the models, retrieval and infrastructure together, using open-source and quantized models alongside the rest of the stack."],
      ["Release it properly", "Google Cloud Build runs the CI/CD pipeline, so changes ship the same way each time."],
    ],
    results: [
      ["85%", 85, "less analysis time, from months to weeks"],
      ["95%", 95, "keyword analysis accuracy"],
      ["70%", 70, "or more off platform cost, from over $500 to between $100 and $150 for 200+ users"],
    ],
    after: ["Five tools around it", "I also delivered an embedding analyser with topic clustering, a SERP feature analyser, a keyword volume analyser, a tool that matches pages for cross-linking, and an open-source alternative to Screaming Frog."],
  },
  {
    id: "product-tagging",
    title: "Product tagging",
    line: "Product categories, read from pictures and pages.",
    figure: "Less manual categorising",
    intro: "A GenAI workflow that sorts a Fortune 500 consumer products company's catalogue using product images and page content.",
    role: specialist,
    tech: "Python, vision-language models, web scraping, prompt engineering",
    scene: "tagging",
    colors: ["#ff7fb0", "#ffd166", "#ffffff"],
    problemTitle: "People were tagging products by hand",
    problem: [
      "The client relied on manual product categorisation. That is slow, and hard to keep up with as a catalogue grows.",
      "Neither source is enough alone. A picture shows what a product looks like, and the page says what it is for. The workflow reads both.",
    ],
    steps: [
      ["Read the picture", "A vision-language model picks out signals from the product image."],
      ["Read the page", "Text is scraped from the product's own page on the site, so the tags reflect how the product is described."],
      ["Match a standard list", "Prompts and classification logic map what both sources say to standard taxonomy tags."],
      ["Check before it counts", "Validation checks and a review workflow test the tags."],
    ],
    outcome: ["A workflow the client's teams can scale", "It reduced manual categorising and gave the client's content teams a repeatable way to tag products."],
  },
  {
    id: "topic-classifier",
    title: "Topic classifier",
    line: "One classifier for every client's search phrases.",
    figure: "60% lower classification cost",
    intro: "A module that sorts search phrases into topics for an enterprise SEO analytics project, with no rules written for a particular client.",
    role: specialist,
    tech: "Python, embeddings, NLP, clustering",
    scene: "sort",
    colors: ["#a6d65c", "#ffd166", "#ffffff"],
    problemTitle: "Every client's data looked different",
    problem: [
      "Search phrases arrived from many client sources, each with its own format and vocabulary. Rules written for one client don't carry over to the next.",
      "The project needed a single approach that worked across all of them, at a lower cost.",
    ],
    steps: [
      ["Compare the options first", "I evaluated several architectures and reviewed the trade-offs with stakeholders before building."],
      ["Keep clients out of the logic", "The module works from the meaning of a phrase, not from client-specific rules, so a new source doesn't need a new classifier."],
      ["Learn from the mistakes", "Validation and error analysis showed where phrases landed in the wrong topic, and guided the improvements."],
    ],
    results: [
      ["60%", 60, "lower classification cost"],
      ["30%", 30, "shorter turnaround"],
    ],
  },
  {
    id: "data-pipelines",
    title: "Amazon data pipelines",
    line: "Faster processing for half the cost.",
    figure: "50% lower operating cost",
    intro: "Production pipelines that prepare Amazon's data for analytics and AI, tuned to do more with less computing power.",
    role: "Associate ML engineer, Prescience Decision Solutions, August 2024 to March 2025",
    tech: "PySpark, Pandas, AWS Glue, Lambda, EC2, S3, Azure",
    scene: "stream",
    colors: ["#4fd8e8", "#ff6b5e", "#ffffff"],
    problemTitle: "Big jobs, big bills and uneven data",
    problem: [
      "Large pipelines cost money for every minute they run, and AWS Glue charges by the processing units a job reserves. Reserve too many and you pay for idle machines.",
      "The data also had quality problems that needed catching before it reached the AI workloads downstream.",
    ],
    steps: [
      ["Make the data consistent", "PySpark and Pandas workflows bring different schemas into one shape, using transformations that can be reused."],
      ["Stop bad records early", "Rule-based checks, validation and exception handling catch problems, and reports leave a trail that can be audited."],
      ["Reserve only what a job needs", "I optimised how the jobs used Glue's processing units. Processing performance improved by 35% while cost fell."],
      ["Keep it stable in production", "I deployed and supported the workflows on AWS and Azure, and worked with engineering on releases and debugging."],
    ],
    results: [
      ["50%", 50, "lower operating cost"],
      ["99.99%", 100, "of identified data quality issues resolved"],
    ],
  },
];
export const caseOf = (id) => cases.find((c) => c.id === id);
