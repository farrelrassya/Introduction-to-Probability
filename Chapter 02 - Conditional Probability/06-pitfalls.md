[Chapter guide](README.md) · [← First steps](05-first-step.md) · **06 of 06** · [Next · Python lab →](02_Conditional_Probability.ipynb)

# When the right fraction answers the wrong question

Imagine that you find a number in a report and can reproduce it exactly. You have checked the arithmetic. There's a second question to ask before you use it. Who went into the denominator, and is that the group you care about?

In the next three examples we'll turn a probability around, recover a missing clue and put back information that was lost when two groups were combined.

## 2.8 Pitfalls and paradoxes

### The prosecutor's fallacy · 2.8.1

Suppose someone tells you that your evidence would be extraordinarily unusual if an explanation were true. Does that make the explanation extraordinarily unlikely now that you've seen the evidence?

Write $I$ for innocence and $E$ for the evidence. Read the two quantities aloud.

| Expression | Start by considering… | Ask… |
|---|---|---|
| $P(E\mid I)$ | Situations where the person is innocent | How often would we see this evidence? |
| $P(I\mid E)$ | Situations with this evidence | How often is the person innocent? |

The **prosecutor's fallacy** is treating the first answer as the second. Think back to the red card. Swapping the two sides leaves the overlap unchanged, but the denominator changes. In an argument about a person's guilt the consequences of that swap can be enormous.

#### Two separate problems in one argument

The chapter describes the case of Sally Clark, whose two sons died in infancy. In the chapter's account an expert used a chance of about one in 8,500 for a newborn dying of sudden infant death syndrome. Squaring that chance gave a figure of roughly one in 73 million. The fallacy in the argument presented in the chapter is to take this figure as the probability that Clark was innocent. Let's separate the two steps that would need justification.

**First, can we square the rate?** Let $S_1$ and $S_2$ describe the two deaths from the proposed cause. The product rule always gives the following expression when the first event has positive probability.

$$
P(S_1,S_2)=P(S_1)P(S_2\mid S_1).
$$

Replacing the second factor by the original rate makes an independence assumption as well as an equal-rate assumption. Children in the same family can share risk factors. Learning what happened to one child may tell us something about the risks faced by the other. A population average by itself can't justify using it a second time.

You saw the same mathematical structure in the [hidden coin](04-independence.md). Flips can be independent once we know the coin and dependent when we don't. Mixing families with different risks could also make two outcomes dependent even if they were independent within each risk group. This identifies a missing assumption. It doesn't tell us what the correct rate would be.

**Second, even if the likelihood were known, which quantity would we have?** Suppose for the sake of the argument that we know the chance of the evidence under innocence. We still have to compare the ways the same evidence could arise under the alternatives. For a model with $I$ and its complement, Bayes' rule gives

$$
P(I\mid E)=\frac{P(E\mid I)P(I)}
{P(E\mid I)P(I)+P(E\mid I^c)P(I^c)}.
$$

The first term in the denominator is also the numerator. If the second term is tiny compared with the first, the fraction is close to one. That can happen even if the first term is small. Both explanations may involve rare events. Their relative contributions are what matter.

For an invented comparison free of courtroom assumptions, imagine a factory where a particular mark is rare even on good parts. In a day's production, suppose nine marked parts came from the good batch and one from the defective batch. Among the marked parts the chance of coming from the good batch is $9/10$. You'd need to know the size of the good batch to work out the opposite conditional. There could have been millions of good parts without the mark.

The chapter recounts that Clark spent more than three years in prison before her conviction was overturned and that other cases were reviewed. The calculation above explains two flaws in an argument. It supplies no numerical verdict about the case.

### The defense attorney's fallacy · 2.8.2

The next story is a hypothetical probability exercise. All the inputs below belong to its model. They aren't estimates to apply to an actual person.

A woman has been murdered. Her husband is on trial. The court learns that he had abused her. The defense argues that among husbands who have abused their wives, only one in ten thousand subsequently murders his wife. Why should the history matter if the probability is so small?

Give the events short names.

- $A$ means the husband previously abused his wife.
- $M$ means the wife was murdered.
- $G$ means the husband committed the murder.

The defense's number is $P(G\mid A)$. That group includes families in which no murder happened at all. We already know $M$. The **defense attorney's fallacy** here is to lose that information. The question asks for $P(G\mid A,M)$.

#### Stay in the group where a murder occurred

Read the chapter's assumptions one at a time. Within the group where $M$ is known, one fifth of the murders were committed by the husband. That's the prior for this stage. Within that fifth, half of the husbands had an abuse history. In the remainder, assume the abuse rate equals the model's overall rate of one tenth.

Imagine 100 cases with $M$ as a convenient way to work through the proportions.

| Among the known murders | Cases | History of abuse | No such history |
|---|---:|---:|---:|
| Husband committed it | 20 | 10 | 10 |
| Somebody else committed it | 80 | 8 | 72 |
| Total | 100 | 18 | 82 |

Before using the history, look down the first numeric column. After learning $A$, move to the second one. Ten of the eighteen cases there are in the first row. So we get $10/18=5/9$.

Here's the same calculation with Bayes' rule. Read every factor with $M$ still in the background.

$$
P(G\mid A,M)=
\frac{P(A\mid G,M)P(G\mid M)}
{P(A\mid G,M)P(G\mid M)+P(A\mid G^c,M)P(G^c\mid M)}.
$$

Substituting the assumed rates recovers exactly the count from the table.

$$
P(G\mid A,M)=\frac{0.5\cdot0.2}{0.5\cdot0.2+0.1\cdot0.8}=\frac59.
$$

The result is over five thousand times the number quoted by the defense. That comparison exposes how different the two questions are. To measure how much the abuse history adds in this model, the useful comparison starts at $P(G\mid M)=1/5$. Adding $A$ raises it to $5/9$. We never needed the one-in-ten-thousand input.

In practice, choosing the population would require care. Which place and time are relevant? How are unreported incidents or unsolved cases counted? Do the rates describe the people in question? The arithmetic assumes those issues have already been settled. The example shows why known information belongs in the calculation.

### Simpson's paradox · Example 2.8.3

Two fictional doctors perform heart surgery and remove Band-Aids. Suppose you get just their overall records. Dr. Hibbert succeeded in 80 of 100 cases. Dr. Nick succeeded in 83 of 100. You might conclude that Nick has the higher success rate for the procedure you need. Look at what happens when we recover the type of procedure.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.6.png" width="1068" alt="Two columns of cases split by procedure. The larger block for Dr. Hibbert is heart surgery, while the larger block for Dr. Nick is Band-Aid removal."></p>

<p align="center"><em>The size of each block shows the number of cases. The share of open dots gives its success rate.</em></p>

Every dot is one case (figure 2.6). An open dot is a success. A filled dot is a failure. The left column is Hibbert and the right is Nick. The upper blocks are heart surgery. The lower blocks are Band-Aid removal. A full line holds ten cases. The position of a dot within its block has no further meaning.

Look across the upper blocks. Hibbert has seven full lines of successes out of nine lines of cases. Nick has just two open dots in a line of ten. Across the lower blocks, Hibbert has an entirely open line. Nick has nine failures in his much larger block.

| Procedure | Hibbert | Nick | Higher observed rate |
|---|---:|---:|---|
| Heart | 70/90 ≈ 77.78% | 2/10 = 20% | Hibbert |
| Band-Aid | 10/10 = 100% | 81/90 = 90% | Hibbert |
| All cases | 80/100 = 80% | 83/100 = 83% | Nick |

This reversal when groups are combined is **Simpson's paradox**. All the counts can be right at the same time. The overall rates describe two different mixes of procedures.

#### Find the weights that changed

Use the book's event names. Let $A$ mean success, $B$ mean Nick was the doctor and $C$ mean heart surgery. Then $B^c$ means Hibbert and $C^c$ means Band-Aid removal.

Within each type, Nick has the smaller observed rate. Write those two comparisons first.

$$
P(A\mid B,C)\lt P(A\mid B^c,C),\qquad
P(A\mid B,C^c)\lt P(A\mid B^c,C^c).
$$

When the procedure is left unspecified, the direction flips to $P(A\mid B)\gt P(A\mid B^c)$. Expand each side by the law of total probability.

$$
P(A\mid B)=P(A\mid B,C)P(C\mid B)+P(A\mid B,C^c)P(C^c\mid B).
$$

$$
P(A\mid B^c)=P(A\mid B^c,C)P(C\mid B^c)+P(A\mid B^c,C^c)P(C^c\mid B^c).
$$

You can read each line as “heart success rate times heart share, plus Band-Aid success rate times Band-Aid share.” The shares come from that doctor's own column. Watch which rate gets the large weight.

$$
P(A\mid B)=\frac{2}{10}(0.1)+\frac{81}{90}(0.9)=0.83.
$$

$$
P(A\mid B^c)=\frac{70}{90}(0.9)+\frac{10}{10}(0.1)=0.80.
$$

For Nick, nine tenths of the weight lands on the easier procedure. For Hibbert that much weight lands on the harder one. The type of procedure is associated both with the doctor and with success. A difference in case mix can distort a comparison. When a third factor influences both group membership and the outcome, it can act as a **confounder**.

#### Compare the same mix

Imagine that each doctor performs the two procedures equally often and keeps the recorded rate on each. Averaging Hibbert's rates gives about 88.89%. Averaging Nick's gives 55%. Those are hypothetical results under a common case mix. They answer a different question from the observed totals.

You could choose another common fraction of heart cases. Call it $w$, between zero and one. Multiply both heart rates by $w$ and both Band-Aid rates by $1-w$. Hibbert's lead in each procedure gets a nonnegative weight. At least one weight is positive, so the sum still favors Hibbert. The graph in the [lab](02_Conditional_Probability.ipynb) shows the entire range of choices.

This example doesn't tell us which adjustment to make in every study. The combined rate can be useful if you want to describe the actual workload. A rate for a particular procedure answers a more specific question. And if the cases within a procedure also differ in difficulty, a comparison of observed rates alone can't establish the causal effect of switching doctors.

#### Look for the hidden grouping

For each of the chapter's other examples, try to name the outcome, the groups and the missing weights.

- **Graduate admissions.** In the book's Berkeley example, the overall admission rate favored men, while many individual departments favored women. The outcome is admission. The comparison is between applicant groups. Each group's distribution of applications across more and less selective departments supplies the weights. The pooled rate alone cannot settle a question about the admissions process within departments.
- **Baseball.** A batting average divides hits by at-bats. Compare two players separately in the first and second halves of a season. A player can lead in both halves but have more of their at-bats in the lower-scoring half. The combined average weights each half by its share of that player's at-bats.
- **Smoking and mortality.** The chapter describes Cochran's comparison of cigarette and cigar smokers. The direction of the mortality comparison within age groups reversed in the pooled data. The cigarette group was younger on average, so the age groups had different weights. This is an example of how an aggregate comparison can mislead.

## 2.9 Recap

### Follow one probability across two days

Imagine we're tracking an event $A$. We learn $B$ on Monday and $C$ on Tuesday. Read the diagram across each row, then down to the next day (figure 2.7).

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.7.png" width="1086" alt="The Monday row updates A after B. The Tuesday row starts with that posterior and adds C, keeping B in every conditional probability."></p>

<p align="center"><em>Monday's last probability is the one you start with on Tuesday.</em></p>

The left boxes describe events and what we have observed. The arrows labeled $P$ lead to the right boxes, where we assign numbers. On Monday morning we have $P(A)$. Once $B$ arrives we restrict attention to $B$. We measure how much of its mass also belongs to $A$.

$$
P(A\mid B)=\frac{P(A,B)}{P(B)}=\frac{P(B\mid A)P(A)}{P(B)}.
$$

On Tuesday morning we already know $B$. The new evidence $C$ has to be evaluated in that world. Read the lower right box with yesterday's posterior as today's prior.

$$
P(A\mid B,C)=\frac{P(A,B,C)}{P(B,C)}
=\frac{P(C\mid A,B)P(A\mid B)}{P(C\mid B)}.
$$

Use the mystery coin as a concrete example. On Monday morning the chance of a fair coin was one half. Monday's three heads brought it to $8/35$. Tuesday's next head has probability $97/140$ given Monday's observations. For a fair coin it has probability one half. The new chance of a fair coin is therefore $(1/2)(8/35)/(97/140)=16/97$. Keep that fraction for the next observation.

### A short checklist for a new problem

1. **State the question and the evidence separately.** Put all known facts on the right of the bar. Check that the evidence has positive probability.
2. **Describe how the evidence arrived.** A child picked at random, a family selected by a rule and a host acting on inside information produce different weights.
3. **Choose a way to calculate.** Use the overlap directly when you can count it. When the reverse conditional is easier, use Bayes' rule. Split the evidence across disjoint cases with the law of total probability to find the denominator.
4. **Check before multiplying.** Independence means learning one event leaves the probability of the other alone. Test it in the population you actually use. Conditional and unconditional independence can each hold without the other.
5. **Look for a repeated problem.** If one step returns you to the same question with a new starting point, write down the first-step equation and its boundary conditions.
6. **Read the answer back in words.** Did you use the right prior? Did you swap the question and the clue? Did you forget an earlier observation or pool groups that needed different weights?

### Check yourself

**1.** In the fictional abuse example, start from the 100 known murders. You now learn there was no previous abuse. Which column belongs in the denominator, and what fraction of those cases involved the husband as perpetrator?

<details>
<summary>Move to a different column</summary>

The last column contains 82 cases. Ten involve the husband as perpetrator. The answer is $10/82=5/41$. Check the split by putting both columns back together. Their guilty counts sum to twenty, giving the original one fifth of all cases.

</details>

**2.** Imagine two players who each have exactly half their at-bats in each half of the season. One has a higher batting average in both halves. Can the other lead overall?

<details>
<summary>Check which weights each player uses</summary>

No. Each player uses the same weights of one half and one half. Adding the two positive leads with those weights leaves a positive overall lead. They can have different total numbers of at-bats without changing this conclusion.

</details>

[Chapter guide](README.md) · [← First steps](05-first-step.md) · [Next · Python lab →](02_Conditional_Probability.ipynb)
