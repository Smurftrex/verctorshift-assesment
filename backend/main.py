from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    try:
        pipeline_data = json.loads(pipeline)
    except json.JSONDecodeError:
        return {"error": "Invalid JSON"}

    nodes = pipeline_data.get('nodes', [])
    edges = pipeline_data.get('edges', [])

    num_nodes = len(nodes)
    num_edges = len(edges)

    # Build adjacency list
    adj_list = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source not in adj_list:
            adj_list[source] = []
        if target not in adj_list:
            adj_list[target] = []
        adj_list[source].append(target)
    
    # DFS for cycle detection
    visited = set()
    rec_stack = set()

    def is_cyclic(v):
        visited.add(v)
        rec_stack.add(v)
        
        for neighbor in adj_list.get(v, []):
            if neighbor not in visited:
                if is_cyclic(neighbor):
                    return True
            elif neighbor in rec_stack:
                return True
                
        rec_stack.remove(v)
        return False

    is_dag = True
    for node in adj_list:
        if node not in visited:
            if is_cyclic(node):
                is_dag = False
                break

    return {'num_nodes': num_nodes, 'num_edges': num_edges, 'is_dag': is_dag}
