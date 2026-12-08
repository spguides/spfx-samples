import { GraphService } from '../services/GraphService';
import { ProfileSource } from '../models/IGraphData';

export interface IGraphProfileProps {
  service: GraphService;
  profileSource: ProfileSource;
  listCount: number;
}
