---
title: "Thinking Like an AI"
slug: "thinking-like-an-ai"
publishedAt: 2026-12-16
description: "Why does an AI give the answer it does? The answer lies in understanding it as an algorithm, not as a person."
tags: ["ai"]
---

When we talk to an AI, most of us do the same thing: we act as if there is someone on the other side. We ask a question, an answer comes back, and we don't wonder "why did it say that?" In this post I want to dig into those questions a little. Does AI think? How does it decide? And when we ask it why it answered the way it did, is the explanation we get actually true?

## Does AI think?

Here is what is going on inside: a language model is a giant mathematical function made of billions of numbers (weights). It takes a text as input and outputs a list of probabilities saying "the next piece could be this." There is no separate module that says "I understand," and no hand-written list of rules behind it. Both knowledge and behavior are spread across those numbers, which are adjusted during training.

But that doesn't make "it's just statistics" correct either. To predict the next piece well, the model learns to represent grammar, facts about the world, and even basic logic and code structures inside itself. Exactly how these representations work is still an active area of research.

That's why I think the thing worth thinking about is **understanding the algorithm**. If you know how something works, you no longer need to ask whether it "thinks." You can already see when to trust it and when to be suspicious.

## What does a language model actually do?

At its core, there is a single job: **look at the text in front of it and predict the next piece (token).** The whole answer is written by repeating that job over and over. Let's walk through the loop step by step.

**1. Text becomes numbers.** The model doesn't see words. The text is first split into tokens, and each token maps to a number. "Hello" might be a single piece, while a rare word might be split into three or four.

**2. Numbers become vectors that carry meaning.** Each token is turned into a vector (an embedding) with hundreds or thousands of dimensions. Tokens used in similar contexts end up close to each other. What we call "meaning" is, inside the model, this geometry.

**3. Attention: who is looking at whom?** This is the heart of the transformer architecture. For every token in a sentence, the model numerically computes "which other tokens do I need the most?" In the sentence "The cat drank the milk because _it_ was hungry," the mechanism that links "it" to the cat is attention. You can think of it as a weighted average: each token collects information from the others in different proportions.

**4. Layers stack on top of each other.** This process repeats across dozens of layers. Each layer refines the representation produced by the one before it.

**5. In the end, a probability distribution comes out.** The final layer produces a score for every token in the vocabulary, and those scores are turned into probabilities. So the output is not an "answer," it is **a list of the probabilities of every possible continuation**. After "The capital of France is," "Paris" is highly probable and "banana" is almost impossible.

**6. A choice is made from that list.** The choice is made not by the model but by the **sampling algorithm**. Think of the probability list as a die: some faces are very heavy and others very light. The die is rolled, and most of the time a heavy face comes up, but sometimes a light one does. The chosen token is added to the text, and the loop starts over.

## Where is the "decision"?

During training, the model was never taught to "decide." It was given only this job: hide a piece of the text, predict it by looking at the rest, and if you're wrong, adjust the weights a little. This was repeated trillions of times.

The abilities we see today, like writing code, translating and reasoning, are by-products of getting that one goal right. Nobody wrote a rule telling the model to "reason." Behavior that looks like logic emerged while it was trying to reduce its prediction error.

So there is no will saying "now let me pick this." Instead there are two things:

- **A probability surface shaped by context.** At every step the model looks at the whole conversation and produces a distribution from it.
- **A choice made from that surface.** This is where the temperature setting comes in. When the temperature is low, the model almost always picks the most probable token, so answers are consistent and monotone. When it's high, less probable options get a chance too, so answers are more creative but riskier.

The reason you get two different answers to the same question is exactly this randomness in the selection step.

## Why did it answer this way?

Once you know the algorithm, this question becomes concrete. A response is shaped by:

1. **Weights:** Everything learned during training. If the model saw a lot of data on a topic, it is strong there, and if it saw little, it is fragile.
2. **Fine-tuning afterwards:** Models are also taught how they should respond (polite, explanatory, cautious). The tone of an answer largely comes from here.
3. **The question itself:** If you ask vaguely, the model fills the gaps with its own guesses. The same question phrased with different words can produce a different answer.
4. **The context window:** Your message, the earlier conversation, the system instructions, any attached files. The model sees all of this as one single piece of text.
5. **Sampling settings and chance:** A single token chosen differently early on can send the entire rest of the answer down another path.

## Asking "why did you answer that way?"

Here is an interesting trap. When you ask the model "why did you say that?", the answer you get is produced by the same algorithm: next-token prediction. So that explanation is not necessarily a direct readout of the computation that produced the answer. It is a plausible-looking text that resembles one.

Research shows that even the step-by-step reasoning models write out does not always reflect the path they actually used. Sometimes they reach the answer because of one clue and give a completely different reason. Humans do something similar: we make a decision first and then write a reasonable justification for it.

That is why it's healthier to read a model's explanation of its own answer as **a hypothesis, not evidence**. If you want to see the real cause, you have to test: change the question, change the context, try again, and see what changes.

## So what does "thinking like an AI" mean?

I put the question mark in the title on purpose, because thinking like an AI doesn't mean trying to think in its place. Everything I described above leads to a single conclusion: the model produces a probability surface, and the answer is a choice made from that surface. That's why we need to learn to work with it in two directions.

**The first is reverse engineering.** When an answer shows up, instead of asking the model "why did you say that?", you work backwards from the answer and ask which context, which missing piece of information and which choice of words made that continuation likely. The model's own explanation was a hypothesis, not proof. The way to find the real cause is to experiment: change one thing and watch how the answer changes. Every answer carries a clue about what happened inside. You have to look at it not as a result but as a trace.

**The second is prompt engineering.** This time you use what you learned from reverse engineering in the forward direction. Since the model predicts the next piece by looking only at the context, the only way to get the answer you want is to design that context. If you write clearly, the probability distribution narrows, and if you leave things out, the model fills the gap with its own assumptions. Writing a prompt is not giving the model an order, it's tilting the probabilities in the direction you want.

The two feed each other in a loop: you decode the answer, change the context, decode the new answer again. Once you can run that loop, the debate over whether the model "thinks" loses its importance, because you now hold something more valuable: a working mental model of how it operates. You know when to trust it, when to verify, and when to rebuild the question.

Thinking like an AI is exactly this: dropping the assumption that the one you're talking to is a person, remembering that you're talking to an algorithm, and acting accordingly.
