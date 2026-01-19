import polars as pl
print("Polars version:", pl.__version__)

try:
    df = pl.DataFrame({"a": ["test"]})
    print("DataFrame creation success")
    
    # Test regex
    out = df.select(pl.col("a").str.replace_all("t", "X"))
    print("Regex success:", out)
except Exception as e:
    print("Polars error:", e)
