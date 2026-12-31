[Chapter guide](README.md) · [← First steps](05-first-step.md) · **06 of 06** · [Next · Python lab →](02_Conditional_Probability.ipynb)

# Which cases belong in the denominator?

Of ten marked parts at a factory, nine came from a good batch. Does that mean 90% of the parts in the good batch have a mark?

We know how many marked parts came from the good batch. We have no idea how many unmarked parts came from it. To answer the second question, we'd need that count too.

## 2.8 Pitfalls and paradoxes

### The prosecutor's fallacy · 2.8.1

Suppose a prosecutor argues that the evidence would be rare if the defendant were innocent. What can you conclude about the chance of innocence given the evidence?

Let $I$ mean the defendant is innocent and $E$ represent the evidence. Compare the groups you'd have to count for each question.

| Expression | Which cases do you start with? | What fraction do you want? |
|---|---|---|
| $P(E\mid I)$ | Cases with an innocent defendant | The fraction with this evidence |
| $P(I\mid E)$ | Cases with this evidence | The fraction with an innocent defendant |

The **prosecutor's fallacy** is treating the first probability as if it answered the second question. As in the two-card problem, the numerator refers to the same overlap. Switching the condition changes the denominator.

#### Two assumptions behind a very small number

The book describes the case of Sally Clark, whose two sons died in infancy. In the chapter's account, an expert used a rate of about one death from sudden infant death syndrome (SIDS) per 8,500 infants. The argument quoted a figure of roughly one in 73 million for two deaths in the same family.

Using the rounded input of one in 8,500, the arithmetic gives

$$
\left(\frac{1}{8500}\right)^2=\frac{1}{72250000}.
$$

Before interpreting that number, we need to ask two questions.

**What would justify squaring the rate?** Let $S_1$ and $S_2$ denote the two deaths from the proposed cause. The multiplication rule gives

$$
P(S_1,S_2)=P(S_1)P(S_2\mid S_1)
$$

when $P(S_1)\gt 0$. To use the same population rate twice, you'd need to justify assigning it to both children and treating the two outcomes as independent. Children in the same family can share risk factors. Learning what happened to the first child might change your assessment of the second child's risk.

Recall the [hidden coin](04-independence.md). Tosses can be independent given the coin yet dependent when you mix the two kinds of coin. Families could also have different underlying risks. Even if outcomes were independent within each risk group, averaging across the groups could introduce dependence. This possibility explains why the population rate alone leaves the second factor uncertain.

**Even if we knew the likelihood, what could we conclude?** Suppose we knew $P(E\mid I)$ for the evidence under consideration. To find $P(I\mid E)$ we would still need a prior and a way to account for the evidence under the alternative. For a model with $I$ and $I^c$, Bayes' rule gives

$$
P(I\mid E)=\frac{P(E\mid I)P(I)}
{P(E\mid I)P(I)+P(E\mid I^c)P(I^c)}.
$$

The first term in the denominator is also the numerator. If the second term is much smaller than the first, the fraction is close to 1. That can happen even when the first term is tiny. A rare observation might be rare under both explanations.

Return to the factory. Suppose the good batch contains 900,000 parts, of which nine have a mark. One other marked part comes from the defective batch. Among good parts, the mark occurs only once in 100,000. Among marked parts, nine in ten are good.

$$
P(\text{mark}\mid\text{good})=\frac{9}{900000}=0.00001,
\qquad P(\text{good}\mid\text{mark})=\frac{9}{9+1}=0.9.
$$

The factory counts let us calculate both directions. The figures quoted in the Clark example don't give us the numbers we'd need to calculate a probability of innocence. The book recounts that Clark spent more than three years in prison before her conviction was overturned and that other cases came under review.

### The defense attorney's fallacy · 2.8.2

In this hypothetical exercise a woman has been murdered and her husband is on trial. The court learns that he had abused her. The defense argues that only one in 10,000 husbands who abuse their wives later murder them, so the history of abuse adds little information.

Take the numbers as assumptions for a probability puzzle. They aren't estimates about actual families or evidence about any particular person.

Let $A$ mean the husband previously abused his wife, $M$ mean his wife was murdered and $G$ mean he committed the murder.

The defense's figure is $P(G\mid A)=1/10000$. That denominator includes families where no murder occurred. Here we already know $M$. The **defense attorney's fallacy** in this example is leaving that fact out of the calculation. We want $P(G\mid A,M)$.

#### Start with the known murders

The model says that among wives who were murdered, one in five was killed by her husband. Among those husbands, half had previously abused their wives. When someone else committed the murder, assume the fraction of husbands with an abuse history equals the model's overall rate of one in ten.

Imagine 100 known murders to make the proportions easier to count. The husband committed 20, and $20(0.5)=10$ of those involved prior abuse. In the 80 remaining cases, $80(0.1)=8$ involved prior abuse by the husband.

| Among known murders | Cases | History of abuse | No such history |
|---|---:|---:|---:|
| Husband committed the murder | 20 | 10 | 10 |
| Someone else committed the murder | 80 | 8 | 72 |
| Total | 100 | 18 | 82 |

Before you learn the history, the husband's share is $20/100=1/5$. After you learn of prior abuse, look only at the 18 cases in that column. The husband committed the murder in ten of them, so the share is $10/18=5/9$.

To write the same calculation with Bayes' rule, keep $M$ in every term. Each row gives the rate of prior abuse for one group of husbands. We weight that rate by the group's share of the 100 cases.

$$
P(G\mid A,M)=
\frac{P(A\mid G,M)P(G\mid M)}
{P(A\mid G,M)P(G\mid M)+P(A\mid G^c,M)P(G^c\mid M)}.
$$

The numerator accounts for ten of the 100 cases. Adding the other eight in the denominator gives the same fraction we found by counting.

$$
P(G\mid A,M)=\frac{0.5(0.2)}{0.5(0.2)+0.1(0.8)}
=\frac{0.10}{0.10+0.08}=\frac59.
$$

This answer is over 5,000 times the figure the defense quoted. The two numbers describe different populations. To measure what the abuse history adds, compare the chance given the murder alone, $1/5$, with the chance given both facts, $5/9$. We didn't need the one-in-10,000 figure for either calculation.

Outside the exercise, you'd have to decide which population and time period to use. Unreported abuse and unsolved cases would complicate the counts. The arithmetic here takes the specified groups and rates as given.

### Simpson's paradox · Example 2.8.3

Two fictional doctors perform heart surgery and remove Band-Aids. Dr. Hibbert reports 80 successes in 100 cases. Dr. Nick reports 83 in 100. Which doctor has the higher success rate for heart surgery? What about Band-Aid removal?

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.6.png" width="1068" alt="Each column shows 100 cases. Hibbert succeeded in 70 of 90 heart operations and 10 of 10 Band-Aid removals. Nick succeeded in 2 of 10 heart operations and 81 of 90 Band-Aid removals."></p>

<p align="center"><em>Each dot represents one case. Open dots are successes and filled dots are failures.</em></p>

Start at the top left (figure 2.6). Hibbert's heart operations fill nine rows of ten dots. Seven rows show successes, so his heart surgery rate is $70/90$. To the right, Nick has two successes in ten operations.

In the lower blocks, Hibbert has one row of ten successes. Nick has 90 cases with nine failures, leaving 81 successes. The position of a dot inside its block doesn't matter.

| Procedure | Hibbert | Nick | Higher observed rate |
|---|---:|---:|---|
| Heart surgery | 70/90 ≈ 77.78% | 2/10 = 20% | Hibbert |
| Band-Aid removal | 10/10 = 100% | 81/90 = 90% | Hibbert |
| All cases | 80/100 = 80% | 83/100 = 83% | Nick |

Hibbert has the higher observed rate for each procedure. Nick has the higher rate overall. This reversal when you combine groups is **Simpson's paradox**.

#### Which procedure gets more weight?

Pick a case at random from the records. Let $A$ mean success, $B$ mean Nick was the doctor and $C$ mean heart surgery. Then $B^c$ identifies Hibbert and $C^c$ identifies Band-Aid removal.

The first two rows of the table say

$$
P(A\mid B,C)\lt P(A\mid B^c,C),\qquad
P(A\mid B,C^c)\lt P(A\mid B^c,C^c).
$$

The last row says $P(A\mid B)\gt P(A\mid B^c)$. To see how that can happen, use total probability to separate each doctor's cases by procedure.

$$
P(A\mid B)=P(A\mid B,C)P(C\mid B)+P(A\mid B,C^c)P(C^c\mid B).
$$

$$
P(A\mid B^c)=P(A\mid B^c,C)P(C\mid B^c)+P(A\mid B^c,C^c)P(C^c\mid B^c).
$$

Each term multiplies the success rate for a procedure by its share of that doctor's workload. Nick performs ten heart operations and 90 Band-Aid removals, so his weights are 0.1 and 0.9.

$$
P(A\mid B)=\frac{2}{10}(0.1)+\frac{81}{90}(0.9)=0.02+0.81=0.83.
$$

Hibbert performs 90 heart operations and ten Band-Aid removals, so his weights go the other way.

$$
P(A\mid B^c)=\frac{70}{90}(0.9)+\frac{10}{10}(0.1)=0.70+0.10=0.80.
$$

Both doctors have more success at removing Band-Aids. Nick performs that easier procedure in nine out of ten cases, and Hibbert performs it in only one out of ten. The overall comparison reflects both the success rates and how often each doctor does each procedure.

A factor that influences both which group a case enters and how the case turns out can act as a **confounder**. Here we'd want to know how the type of procedure affects both the choice of doctor and the chance of success.

#### Give both doctors the same mix

Suppose both doctors performed equal numbers of each procedure and kept their recorded rates within each type. Give the two rates equal weights.

$$
\text{Hibbert}\quad \frac12\left(\frac{70}{90}+\frac{10}{10}\right)=\frac89\approx 0.889,
$$

$$
\text{Nick}\quad \frac12\left(\frac{2}{10}+\frac{81}{90}\right)=0.55.
$$

Now Hibbert leads, about 88.89% to 55%. Would a different common mix change that ranking?

Let $w$ be the share of heart operations for both doctors, between 0 and 1. The share of Band-Aid removals is $1-w$. Subtract Nick's weighted rate from Hibbert's.

$$
w\left(\frac{70}{90}-\frac{2}{10}\right)
+(1-w)\left(\frac{10}{10}-\frac{81}{90}\right)
=w\frac{26}{45}+(1-w)\frac{1}{10}.
$$

Both differences are positive. The weights are nonnegative and at least one is positive, so Hibbert leads for any common mix. In the [lab](02_Conditional_Probability.ipynb), compare the two lines at the same horizontal position to see this for yourself. The dots on those lines show the doctors' actual, different case mixes.

Which rate should you use? To describe the cases each doctor actually handled, use the observed totals. For a question about one procedure, look at that row. Even within a procedure, patients may differ in how difficult their cases are. These records alone can't establish what would happen to a particular patient if they switched doctors.

#### Other places to look for different weights

**Graduate admissions.** In the book's Berkeley example, the overall admission rate was higher for men. In many individual departments, the rate was higher for women. Women applied more often to departments with lower admission rates. To reconstruct each group's overall rate, weight each department by its share of that group's applications. The overall comparison alone can't settle a question about decisions within departments.

**Baseball.** A batting average divides hits by at-bats. Imagine one player gets 4 hits in 10 at-bats in the first half of the season and 18 in 90 in the second. Another gets 27 in 90 and then 1 in 10. The first player leads in both halves, 40% to 30% and 20% to 10%. Yet the second player leads for the season, 28 hits out of 100 against 22. Most of the first player's at-bats came in the lower-scoring half.

**Smoking and mortality.** In Cochran's comparison as described in the chapter, cigarette smokers had a higher mortality rate than cigar smokers within each age group. The overall rate was lower for cigarette smokers. The cigarette smokers were younger on average, so younger age groups carried more weight in their overall rate.

## 2.9 Recap

### Updating the same probability over two days

You're interested in event $A$. On Monday you learn $B$. On Tuesday you learn $C$. The diagram (figure 2.7) keeps the observations on the left and the probabilities you assign on the right.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.7.png" width="1086" alt="Monday starts with a prior for A and updates it after learning B. Tuesday uses Monday's posterior as the new prior, then updates on C while retaining B."></p>

<p align="center"><em>Monday's posterior is Tuesday's starting probability.</em></p>

Read across the top row. Before Monday's news, your prior is $P(A)$. Once you learn $B$, ask what share of $B$ also belongs to $A$. You can calculate that share from the intersection or use Bayes' rule.

$$
P(A\mid B)=\frac{P(A,B)}{P(B)}=\frac{P(B\mid A)P(A)}{P(B)}.
$$

In the bottom row, you already know $B$. To add $C$, ask how likely Tuesday's news was given Monday's information. That's why the last denominator is $P(C\mid B)$.

$$
P(A\mid B,C)=\frac{P(A,B,C)}{P(B,C)}
=\frac{P(C\mid A,B)P(A\mid B)}{P(C\mid B)}.
$$

For the mystery coin, let $A$ mean the coin is fair, $B$ mean Monday's three flips were heads and $C$ mean Tuesday's next flip is heads. You chose between the coins with equal probability, so you started at $1/2$. Monday's three heads brought the probability of a fair coin down to $8/35$.

Tuesday morning, the fair coin gets weight $8/35$ and the biased coin gets $27/35$. Your prediction for heads is

$$
P(C\mid B)=\frac12\cdot\frac{8}{35}+\frac34\cdot\frac{27}{35}=\frac{97}{140}.
$$

You flip and see another head. Given the fair coin, that flip had probability $1/2$ even after the first three heads. Update once more.

$$
P(A\mid B,C)=\frac{(1/2)(8/35)}{97/140}=\frac{16}{97}.
$$

If you keep flipping, start the next calculation with $16/97$ for the fair coin. That number already accounts for all four heads.

### Questions to ask on a new problem

1. What am I trying to find out, and what do I already know? Put the question on the left of the bar. Check that the evidence on the right has positive probability.
2. How did I get this information? Picking a child at random and checking a family record give different chances of seeing the same clue.
3. Can I count the overlap directly? If the reverse conditional is easier to find, use Bayes' rule. For the denominator, split the evidence into cases that cover it once each.
4. What justifies multiplying these probabilities? The chain rule keeps earlier observations in the later factors. Dropping them requires independence in the group you're using.
5. After the first step, am I facing the same question again? Write down the possible next states and identify the ones where you know the answer.
6. Which group does my answer describe? Read it back in words. If you've combined groups, check how much each contributed to the total.

### Check yourself

**1.** In the fictional defense example, start with the 100 known murders. Suppose you learn there was no history of abuse. Which column should you use? In what fraction of those cases did the husband commit the murder?

<details>
<summary>Compare cases with no history of abuse</summary>

The last column has 82 cases. In ten of them the husband committed the murder, so $P(G\mid A^c,M)=10/82=5/41$.

Check both columns together. The ten cases here and the ten with prior abuse give 20 out of 100, the original $1/5$.

</details>

**2.** Two baseball players each have half their at-bats in the first half of the season and half in the second. One player has the higher batting average in both halves. Can the other player lead overall?

<details>
<summary>Compare the weights for the two halves</summary>

No. Let $d_1$ and $d_2$ be the first player's leads in the two halves. Since both players use the same weights, the overall lead is $(1/2)d_1+(1/2)d_2$. Both terms are positive.

The players can have different total numbers of at-bats. What matters here is that each divides their own at-bats equally between the two halves.

</details>

[Chapter guide](README.md) · [← First steps](05-first-step.md) · [Next · Python lab →](02_Conditional_Probability.ipynb)
