---
title: "Some important learnings while training Neural Networks"
date: 2026-12-18
kind: video
sourceType: youtube
author: "Bhavik Ostwal"
tags: [machine-learning, neural-networks, deep-learning, pytorch, backpropagation, transformers]
status: in-progress
importance: essential
description: "Learnings and useful insights from Andrej Karpathy's lectures and blog posts on neural networks, backpropagation, and transformers."
url: "https://youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ&si=FBuqM8gl2ecgZv-r"
media: "https://www.youtube-nocookie.com/embed/videoseries?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"
---

I'm revisiting **Andrej Karpathy's Neural Networks: Zero to Hero** series. It starts with the basics, builds things step by step, and eventually gets to GPT. Going through it again is a good way to connect some of the ideas that can feel separate when first learning them. This page is where I'm keeping a few important things from the series that are worth coming back to. It is not meant to cover every video, just the bits that helped things make more sense.

Before a network has learned anything, its outputs should not look certain. If there are $N$ equally likely classes, starting with logits close to zero gives each class roughly the same chance, so the cross-entropy loss begins around $\log(N)$. That is a handy check: if the first loss is far from this, something may already be wrong. From there, **weight initialisation** starts to matter. We want values to stay at a reasonable scale as they pass through layer after layer. A common starting point is to scale weights by $1/\sqrt{\text{fan-in}}$, and Kaiming initialization goes a step further by taking the activation into account. Its gain is $\sqrt{2}$ for ReLU and $5/3$ for tanh.

That scaling is not just a small detail. When the values entering **tanh or sigmoid** become too large, the outputs sit in the flat parts of the curve and their gradients get very close to zero. ReLU has its own issue: a neuron can stop firing if its inputs keep falling below zero. This is why looking only at the loss does not tell the whole story. Plotting histograms of pre-activations, activations, and gradients makes it easier to see whether values are growing, fading away, or getting stuck.

**Batch Normalization** helps keep activations in a more useful range. It normalizes them using the mean and variance of the current batch, then applies a learnable scale $\gamma$ and shift $\beta$. There is a small but useful consequence here: when a Linear or Conv layer goes straight into BatchNorm, its bias is usually not needed. BatchNorm subtracts the mean anyway, which removes that bias, and $\beta$ already gives it a learnable shift. So a layer like `nn.Linear(128, 256, bias=False)` followed by `nn.BatchNorm1d(256)` is enough. During training, BatchNorm uses the current batch and updates its running statistics; during evaluation, it uses those saved statistics, which is why `model.eval()` matters. Residual connections help with another part of the same problem. They give information and gradients a shorter route through a deep network. Along with normalization and optimizers such as Adam, they make deeper models easier to train, but it is still worth checking how values and gradients move through the layers.

### Positional embeddings

The question of what information a model gets also comes up with **positional embeddings** in Transformers. Self-attention can compare tokens, but it does not know their order unless we give it that information. The original Transformer adds position using sine and cosine waves at different frequencies. The interesting part is that moving by a fixed number of positions can be described by the same linear transformation, wherever we start. You can think of each sine-cosine pair as rotating by a fixed amount for that shift.

<p align="center"><img src="/images/positional-encoding.svg" alt="High-resolution heatmap of sinusoidal positional encodings across 128 embedding dimensions and positions 0 through 50" width="560" /></p>

<p align="center"><em>Figure: Vector redraw of Figure 2, based on <a href="https://kazemnejad.com/blog/transformer_architecture_positional_encoding/">Amirhossein Kazemnejad's article on Transformer positional encoding</a>.</em></p>

[Timo Denk's explanation of this relationship](https://blog.timodenk.com/linear-relationships-in-the-transformers-positional-encoding/) helped make this part of the design easier to follow. It is a neat way to give the model a sense of position without learning a separate vector for every possible position.
