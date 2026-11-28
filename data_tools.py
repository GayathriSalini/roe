"""data_tools: load data, weighted stats, group-by tables, quick charts."""
import pandas as pd
import numpy as np


def load(path, **kw):
    p = str(path).lower()
    if p.endswith((".jsonl", ".ndjson")):
        return pd.read_json(path, lines=True, **kw)
    if p.endswith(".json"):
        return pd.read_json(path, **kw)
    if p.endswith((".xlsx", ".xls")):
        return pd.read_excel(path, **kw)
    if p.endswith(".parquet"):
        return pd.read_parquet(path, **kw)
    if p.endswith(".tsv"):
        return pd.read_csv(path, sep="\t", **kw)
    return pd.read_csv(path, **kw)


def weighted_mean(df, value, weight):
    return float((df[value] * df[weight]).sum() / df[weight].sum())


def weighted_sum(df, value, weight):
    return float((df[value] * df[weight]).sum())


def group_table(df, by, value, agg="mean", weight=None):
    """Group-by table; with `weight`, agg is a weighted mean."""
    if weight:
        g = df.groupby(by).apply(lambda d: (d[value] * d[weight]).sum() / d[weight].sum(), include_groups=False)
        return g.rename(value).reset_index()
    return df.groupby(by)[value].agg(agg).reset_index()


def chart(df, x, y, path="chart.png", kind="bar", title=None):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    ax = df.plot(x=x, y=y, kind=kind, figsize=(8, 5), title=title)
    ax.figure.tight_layout()
    ax.figure.savefig(path, dpi=120)
    plt.close(ax.figure)
    return path
