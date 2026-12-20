"""Smallest-arc WGS84 extents for map camera fitting, including the antimeridian."""

def positions(coordinates):
    if len(coordinates) >= 2 and isinstance(coordinates[0], (int, float)):
        yield coordinates
    else:
        for child in coordinates:
            yield from positions(child)


def bounds(geometry):
    # The complement of the largest empty longitude gap is the smallest arc.
    # This keeps Fiji and other antimeridian areas from fitting the whole world.
    points = list(positions(geometry["coordinates"]))
    longitudes = sorted(set(point[0] % 360 for point in points))
    gaps = [
        (
            longitudes[(i + 1) % len(longitudes)]
            + (360 if i == len(longitudes) - 1 else 0)
            - longitude,
            i,
        )
        for i, longitude in enumerate(longitudes)
    ]
    gap, index = max(gaps)
    west = longitudes[(index + 1) % len(longitudes)]
    if west > 180:
        west -= 360
    return [
        west,
        min(point[1] for point in points),
        west + 360 - gap,
        max(point[1] for point in points),
    ]
