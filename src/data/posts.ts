export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    category: 'technical' | 'personal';
    date: string;
    readTime: string;
    image?: string;
    tags: string[];
    content: string;
}

export const posts: BlogPost[] = [
    {
        id: '1',
        title: 'Top 5 ML Projects to Build in 2025',
        excerpt: 'Machine Learning is evolving rapidly. Here are the top 5 projects that will help you master new architectures and get hired.',
        category: 'technical',
        date: 'Jan 15, 2025',
        readTime: '5 min read',
        tags: ['Machine Learning', 'Career', 'Python'],
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800',
        content: `
## The Landscape of ML in 2025

Machine Learning has moved beyond simple classification tasks. Today, it's about Generative AI, Edge Computing, and Multimodal systems. If you want to stand out, you need to build projects that demonstrate understanding of these modern architectures.

### 1. Multimodal RAG System
Build a system that can query both text and images. Use LlamaIndex or LangChain to connect a vector database (like Pinecone) with a vision-language model.

### 2. Edge AI Surveillance
Deploy a lightweight YOLO model on a Raspberry Pi or Jetson Nano. Focus on optimization techniques like quantization and pruning to make it run in real-time.

### 3. Personalized LLM Finetuning
Take an open-source model (like Mistral or Llama 3) and fine-tune it on a specific dataset (e.g., medical records or legal documents) using QLoRA.
        `
    },
    {
        id: '2',
        title: 'Why Python is the Best Investment',
        excerpt: 'From automation to AI, Python is the Swiss Army knife of coding. Here is why you should double down on it this year.',
        category: 'technical',
        date: 'Jan 10, 2025',
        readTime: '4 min read',
        tags: ['Python', 'Development', 'Future'],
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
        content: `
## Why Python Remains Undefeated

In a world of Rust and Go, Python stands tall. Why? Because it is the lingua franca of data.

### Automation & Scripting
Python's "automate the boring stuff" philosophy is more relevant than ever. With libraries like Selenium, PyAutoGUI, and pandas, you can turn hours of manual work into a 10-second script.

### The AI Ecosystem
PyTorch, TensorFlow, Scikit-learn, Hugging Face - they all treat Python as a first-class citizen. If you want to work in AI, you speak Python.
        `
    },
    {
        id: '3',
        title: 'Defining My Engineering Identity',
        excerpt: 'The journey from writing simple scripts to building complex systems. How I found my passion in bridging the gap between data and design.',
        category: 'personal',
        date: 'Jan 05, 2025',
        readTime: '6 min read',
        tags: ['Story', 'Growth', 'Reflection'],
        image: '/images/profile.jpg',
        content: `
## Finding My Voice in Code

I started coding because I was curious. I kept coding because I realized it was a superpower. But for a long time, I felt like just a "coder" - someone who translates logic into syntax.

It wasn't until I started building projects that solved *my* problems that I felt like an *engineer*.

### The Turning Point
Building the Vision Lab was a turning point. It wasn't just about getting 99% accuracy; it was about designing an interface that made the AI feel accessible. It was about telling a story through data.

My identity isn't just "Python Developer". It's a blend of analytical rigor and creative expression. I am an engineer who writes diaries, a developer who cares about design, and a learner who teaches.
        `
    },
    {
        id: '4',
        title: 'Solving the Imbalanced Dataset Problem',
        excerpt: 'A deep dive into how I used ResNet50 and Transfer Learning to build the Face View Classifier with 99.3% accuracy.',
        category: 'technical',
        date: 'Dec 28, 2024',
        readTime: '8 min read',
        tags: ['Computer Vision', 'Deep Learning', 'ResNet50'],
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
        content: `
## The Challenge of Imbalance

Real-world data is rarely perfect. When I started working on the Face View Classifier, I had thousands of "Frontal" images but only a few hundred "Side Profile" ones. A standard model simply guessed "Frontal" every time and got high accuracy but zero utility.

### The Solution: Transfer Learning & Augmentation
1. **Data Augmentation**: I used albumentations to rotate, flip, and adjust lighting on the minority class images.
2. **Transfer Learning**: Instead of training from scratch, I used ResNet50 pre-trained on ImageNet. This allowed the model to understand basic features (edges, textures) immediately.
3. **Weighted Loss**: I implemented a weighted CrossEntropyLoss to penalize mistakes on the minority class more heavily.

The result? A robust 99.3% accuracy that actually works in the wild.
        `
    },
    {
        id: '5',
        title: 'The Art of Visual Storytelling',
        excerpt: 'Code is logic, but products are about emotion. How visual storytelling enhances the user experience in technical products.',
        category: 'personal',
        date: 'Dec 20, 2024',
        readTime: '5 min read',
        tags: ['Design', 'UX', 'Philosophy'],
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800',
        content: `
## Beyond the Terminal

We often treat UI/UX as an afterthought. "If the backend works, the product works," we say. But users don't interact with your backend. They interact with your story.

Visual storytelling in software is about guiding the user's attention. It's about using motion (like Framer Motion) to explain changes in state. It's about using color to signal intent.

When you build a product, you are crafting an experience. Don't just write code; paint with it.
        `
    }
];
