import math
import networkx as nx

TRUCK_CAPACITY_TPD = 5

def calculate_trucks_required(predicted_waste):
    return math.ceil(predicted_waste / TRUCK_CAPACITY_TPD)

def static_truck_allocation():
    return 3 * TRUCK_CAPACITY_TPD

def calculate_efficiency(actual_waste, optimized_allocation):
    static_supply = static_truck_allocation()
    static_wastage = static_supply - actual_waste
    optimized_wastage = optimized_allocation - actual_waste

    if static_wastage <= 0:
        return 0

    improvement = ((static_wastage - optimized_wastage) / static_wastage) * 100
    return round(improvement, 2)


# ---------------- GRAPH ROUTING ---------------- #

def build_pune_graph():
    G = nx.Graph()

    # Example ward connections (distance in km)
    G.add_edge("Viman Nagar", "Kharadi-Chandan Nagar", weight=4)
    G.add_edge("Viman Nagar", "Kalas-Dhanori", weight=5)
    G.add_edge("Kharadi-Chandan Nagar", "Wadgaon-Sheri-Kalyani nagar", weight=3)
    G.add_edge("Kalas-Dhanori", "Wadgaon-Sheri-Kalyani nagar", weight=6)

    return G


def shortest_route(start, end):
    G = build_pune_graph()
    path = nx.dijkstra_path(G, start, end, weight="weight")
    distance = nx.dijkstra_path_length(G, start, end, weight="weight")
    return path, distance