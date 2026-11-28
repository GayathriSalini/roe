"""sim: template for simulating a payoff-based game from its rules, to compare plans.

Edit `payoff(my_action, their_action, round_no, history)` to match the real rules,
define strategies as functions `strategy(history) -> action`, then:
    python sim.py            # runs the demo (iterated prisoner's-dilemma-style trade)
"""
import random, statistics as st

ACTIONS = ["cooperate", "defect"]


def payoff(me, them, round_no=0, history=None):
    """EDIT ME from the question's rules. Returns (my_points, their_points)."""
    table = {("cooperate", "cooperate"): (3, 3), ("cooperate", "defect"): (0, 5),
             ("defect", "cooperate"): (5, 0), ("defect", "defect"): (1, 1)}
    return table[(me, them)]


def always(a):
    return lambda hist: a


def tit_for_tat(hist):
    return hist[-1][1] if hist else "cooperate"


def noisy(strategy, p=0.05):
    return lambda hist: random.choice(ACTIONS) if random.random() < p else strategy(hist)


def play(s1, s2, rounds=50):
    h1, h2, t1, t2 = [], [], 0, 0
    for r in range(rounds):
        a, b = s1(h1), s2(h2)
        p1, p2 = payoff(a, b, r, h1)
        h1.append((a, b)); h2.append((b, a)); t1 += p1; t2 += p2
    return t1, t2


def compare(plans: dict, opponents: dict, rounds=50, trials=200):
    """Mean score of every plan vs every opponent (opponents may be random/noisy)."""
    print(f"{'plan':<16}" + "".join(f"{o:>14}" for o in opponents) + f"{'AVG':>10}")
    for pn, ps in plans.items():
        scores = []
        for on, os_ in opponents.items():
            scores.append(st.mean(play(ps, os_, rounds)[0] for _ in range(trials)))
        print(f"{pn:<16}" + "".join(f"{x:>14.1f}" for x in scores) + f"{st.mean(scores):>10.1f}")


if __name__ == "__main__":
    compare({"always_coop": always("cooperate"), "always_defect": always("defect"), "tit_for_tat": tit_for_tat},
            {"coop": always("cooperate"), "defect": always("defect"), "tft": tit_for_tat,
             "noisy_tft": noisy(tit_for_tat, .1)})
